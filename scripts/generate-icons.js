const fs = require('fs')
const path = require('path')
const zlib = require('zlib')

const SIZE = 81
const OUT_DIR = path.join(__dirname, '..', 'assets', 'tabbar')

function crc32(buf) {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
    }
    table[i] = c >>> 0
  }
  let crc = 0xFFFFFFFF
  for (let i = 0; i < buf.length; i++) {
    crc = table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8)
  }
  return ((crc ^ 0xFFFFFFFF) >>> 0)
}

function createChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type)
  const crc = crc32(Buffer.concat([typeBuf, data]))
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc, 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

function createPNG(width, height, draw) {
  const pixels = Buffer.alloc(width * height * 4, 0)
  draw(pixels, width, height)

  const chunks = []
  chunks.push(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]))

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0
  chunks.push(createChunk('IHDR', ihdr))

  let rawData = Buffer.alloc(0)
  for (let y = 0; y < height; y++) {
    const row = Buffer.alloc(1 + width * 4)
    row[0] = 0
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      row.writeUInt8(pixels[i], 1 + x * 4)
      row.writeUInt8(pixels[i + 1], 1 + x * 4 + 1)
      row.writeUInt8(pixels[i + 2], 1 + x * 4 + 2)
      row.writeUInt8(pixels[i + 3], 1 + x * 4 + 3)
    }
    rawData = Buffer.concat([rawData, row])
  }
  chunks.push(createChunk('IDAT', zlib.deflateSync(rawData)))
  chunks.push(createChunk('IEND', Buffer.alloc(0)))

  return Buffer.concat(chunks)
}

function setPixel(pixels, w, x, y, r, g, b, a) {
  if (x < 0 || y < 0 || x >= w || y >= w) return
  const i = (y * w + x) * 4
  pixels[i] = r
  pixels[i + 1] = g
  pixels[i + 2] = b
  pixels[i + 3] = a
}

function fillRect(pixels, w, x, y, rw, rh, r, g, b, a) {
  for (let dy = 0; dy < rh; dy++) {
    for (let dx = 0; dx < rw; dx++) {
      setPixel(pixels, w, x + dx, y + dy, r, g, b, a)
    }
  }
}

function fillCircle(pixels, w, cx, cy, radius, r, g, b, a) {
  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      if (x * x + y * y <= radius * radius) {
        setPixel(pixels, w, cx + x, cy + y, r, g, b, a)
      }
    }
  }
}

function fillRoundRect(pixels, w, x, y, rw, rh, radius, r, g, b, a) {
  for (let dy = 0; dy < rh; dy++) {
    for (let dx = 0; dx < rw; dx++) {
      const px = dx - (dx < radius ? dx : (dx >= rw - radius ? dx - (rw - radius) : radius))
      const py = dy - (dy < radius ? dy : (dy >= rh - radius ? dy - (rh - radius) : radius))
      const cx = dx < radius ? radius : (dx >= rw - radius ? rw - radius - 1 : dx)
      const cy = dy < radius ? radius : (dy >= rh - radius ? rh - radius - 1 : dy)
      const dist = Math.sqrt((dx - cx) ** 2 + (dy - cy) ** 2)
      if (dist <= radius) {
        setPixel(pixels, w, x + dx, y + dy, r, g, b, a)
      }
    }
  }
}

function drawLine(pixels, w, x1, y1, x2, y2, thickness, r, g, b, a) {
  const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
  const steps = Math.max(dist, 1)
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = Math.round(x1 + (x2 - x1) * t)
    const y = Math.round(y1 + (y2 - y1) * t)
    fillCircle(pixels, w, x, y, thickness / 2, r, g, b, a)
  }
}

const icons = {
  guide: (pixels, w, color) => {
    const c = Math.floor(w / 2)
    fillRoundRect(pixels, w, 8, 8, w - 16, w - 16, 16, ...color, 255)
    fillCircle(pixels, w, c, c, 18, 255, 255, 255, 255)
    fillCircle(pixels, w, c, c, 8, ...color, 255)
    drawLine(pixels, w, c, c - 14, c, c - 6, 5, ...color, 255)
  },
  lottery: (pixels, w, color) => {
    const c = Math.floor(w / 2)
    fillRoundRect(pixels, w, 8, 8, w - 16, w - 16, 16, ...color, 255)
    fillCircle(pixels, w, c, c + 2, 20, 255, 255, 255, 255)
    fillCircle(pixels, w, c, c + 2, 14, ...color, 255)
    fillCircle(pixels, w, c, c + 2, 8, 255, 255, 255, 255)
    drawLine(pixels, w, c, c - 18, c, c - 6, 5, 255, 255, 255, 255)
  },
  bmi: (pixels, w, color) => {
    fillRoundRect(pixels, w, 8, 8, w - 16, w - 16, 16, ...color, 255)
    fillRect(pixels, w, 24, 34, 33, 4, 255, 255, 255, 255)
    fillRect(pixels, w, 24, 44, 33, 4, 255, 255, 255, 255)
    fillRect(pixels, w, 24, 54, 33, 4, 255, 255, 255, 255)
    fillCircle(pixels, w, 28, 28, 4, 255, 255, 255, 255)
  },
  habits: (pixels, w, color) => {
    const c = Math.floor(w / 2)
    fillRoundRect(pixels, w, 8, 8, w - 16, w - 16, 16, ...color, 255)
    drawLine(pixels, w, 26, 42, 36, 54, 5, 255, 255, 255, 255)
    drawLine(pixels, w, 36, 54, 56, 30, 5, 255, 255, 255, 255)
  },
  more: (pixels, w, color) => {
    fillRoundRect(pixels, w, 8, 8, w - 16, w - 16, 16, ...color, 255)
    fillCircle(pixels, w, 28, w / 2, 4, 255, 255, 255, 255)
    fillCircle(pixels, w, w / 2, w / 2, 4, 255, 255, 255, 255)
    fillCircle(pixels, w, w - 28, w / 2, 4, 255, 255, 255, 255)
  }
}

const COLORS = {
  normal: [153, 153, 153],
  active: [76, 175, 80]
}

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true })
}

Object.keys(icons).forEach(name => {
  const normal = createPNG(SIZE, SIZE, (pixels, w) => icons[name](pixels, w, COLORS.normal))
  const active = createPNG(SIZE, SIZE, (pixels, w) => icons[name](pixels, w, COLORS.active))
  fs.writeFileSync(path.join(OUT_DIR, `${name}.png`), normal)
  fs.writeFileSync(path.join(OUT_DIR, `${name}-active.png`), active)
})

console.log('Icons generated at', OUT_DIR)
