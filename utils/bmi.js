/**
 * BMI 计算与健康建议
 */

/**
 * 计算 BMI
 * @param {number} heightCm 身高（厘米）
 * @param {number} weightKg 体重（公斤）
 * @returns {number} 保留 1 位小数的 BMI
 */
function calculateBMI(heightCm, weightKg) {
  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    return 0
  }
  const heightM = heightCm / 100
  const bmi = weightKg / (heightM * heightM)
  return Math.round(bmi * 10) / 10
}

/**
 * 获取 BMI 分类
 * @param {number} bmi
 */
function getBMICategory(bmi) {
  if (bmi <= 0) return { label: '未知', color: '#999999', code: 'unknown' }
  if (bmi < 18.5) return { label: '偏瘦', color: '#FFC107', code: 'underweight' }
  if (bmi < 24) return { label: '正常', color: '#4CAF50', code: 'normal' }
  if (bmi < 28) return { label: '超重', color: '#FF9800', code: 'overweight' }
  return { label: '肥胖', color: '#F44336', code: 'obese' }
}

/**
 * 获取健康建议
 * @param {string} categoryCode BMI 分类 code
 * @param {boolean} hasDiabetes 是否患有糖尿病
 */
function getSuggestion(categoryCode, hasDiabetes = true) {
  const common = hasDiabetes
    ? '建议定时监测血糖，主食粗细搭配，控制总热量，少油少盐，避免含糖饮料。'
    : '保持均衡饮食，适量运动，定期体检。'

  const map = {
    underweight: `体重偏轻，建议适当增加优质蛋白摄入，如鸡蛋、鱼、豆制品，避免过度节食。${common}`,
    normal: `体重在健康范围内，请继续保持。${common}`,
    overweight: `体重已超标，建议控制主食和油脂摄入，增加蔬菜比例，每天进行 30 分钟以上中等强度运动。${common}`,
    obese: `体重达到肥胖标准，建议在医生或营养师指导下制定减重计划，循序渐进。${common}`,
    unknown: '请输入有效的身高和体重，以便计算 BMI 并给出建议。'
  }

  return map[categoryCode] || map.unknown
}

module.exports = {
  calculateBMI,
  getBMICategory,
  getSuggestion
}
