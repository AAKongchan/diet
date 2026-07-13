/**
 * 糖尿病各地区饮食指南示例数据
 * 参考国家卫健委《成人糖尿病食养指南》因地制宜原则编写
 * 仅作示例，非官方逐字内容
 */

const regions = [
  {
    id: 'north',
    name: '北方地区',
    description: '主食以面食、杂粮为主，口味偏咸；建议多选用全麦、荞麦、燕麦等粗杂粮，控制盐摄入，多用蒸、煮、炖。',
    recipes: {
      breakfast: [
        {
          id: 'north-b1',
          name: '杂粮馒头 + 豆浆',
          ingredients: ['全麦馒头 75g', '无糖豆浆 250ml', '水煮蛋 1个', '凉拌黄瓜 100g'],
          calories: 320,
          tags: ['低GI', '高纤维'],
          method: '馒头蒸熟，豆浆选择无糖现磨，鸡蛋水煮，黄瓜少盐凉拌。'
        },
        {
          id: 'north-b2',
          name: '燕麦南瓜粥',
          ingredients: ['燕麦 40g', '南瓜 100g', '脱脂牛奶 200ml', '核桃 10g'],
          calories: 280,
          tags: ['低GI', '暖胃'],
          method: '燕麦与南瓜同煮成粥，加入温牛奶，撒入碎核桃。'
        },
        {
          id: 'north-b3',
          name: '荞麦蔬菜煎饼',
          ingredients: ['荞麦面 50g', '鸡蛋 1个', '胡萝卜丝 50g', '生菜 50g'],
          calories: 290,
          tags: ['粗粮', '控糖'],
          method: '荞麦面糊加蛋液和蔬菜丝摊成薄饼，少油煎熟。'
        }
      ],
      lunch: [
        {
          id: 'north-l1',
          name: '糙米饭 + 清蒸鱼',
          ingredients: ['糙米饭 100g', '鲈鱼 100g', '蒜蓉西兰花 150g', '紫菜蛋花汤 1碗'],
          calories: 480,
          tags: ['优质蛋白', '低脂'],
          method: '鲈鱼清蒸，西兰花焯水后蒜蓉炒制，米饭控制在一小碗。'
        },
        {
          id: 'north-l2',
          name: '全麦水饺 + 拌豆腐丝',
          ingredients: ['全麦水饺 8个（韭菜虾仁馅）', '拌豆腐丝 100g', '凉拌菠菜 100g'],
          calories: 460,
          tags: ['控量', '高钙'],
          method: '水饺煮制，蘸料用醋和少量蒜泥，避免高糖蘸料。'
        },
        {
          id: 'north-l3',
          name: '杂豆饭 + 番茄牛腩',
          ingredients: ['杂豆饭 100g', '番茄炖牛腩 120g', '凉拌莴笋 150g'],
          calories: 510,
          tags: ['补铁', '低盐'],
          method: '牛腩去油炖煮，番茄提鲜，少放盐。'
        }
      ],
      dinner: [
        {
          id: 'north-d1',
          name: '小米粥 + 蒸南瓜 + 拌木耳',
          ingredients: ['小米粥 1小碗', '蒸南瓜 150g', '凉拌木耳 100g', '卤豆腐干 50g'],
          calories: 340,
          tags: ['易消化', '低脂'],
          method: '小米不宜过烂，南瓜蒸熟，木耳凉拌少油。'
        },
        {
          id: 'north-d2',
          name: '荞麦面 + 鸡丝黄瓜',
          ingredients: ['荞麦面条 80g', '鸡丝 80g', '黄瓜丝 100g', '醋溜白菜 150g'],
          calories: 380,
          tags: ['低GI', '清爽'],
          method: '面条煮熟过凉水，鸡胸肉丝水煮，配少油蔬菜。'
        },
        {
          id: 'north-d3',
          name: '玉米 + 清蒸豆腐 + 拌海带',
          ingredients: ['煮玉米 1根（约150g）', '清蒸嫩豆腐 150g', '拌海带丝 100g'],
          calories: 320,
          tags: ['高纤维', '低卡'],
          method: '玉米带须煮制，豆腐清蒸淋少许酱油，海带焯水凉拌。'
        }
      ]
    }
  },
  {
    id: 'south',
    name: '南方地区',
    description: '主食以大米为主，饮食清淡、喜食鱼虾；建议粗细搭配，多用蒸煮，控制油糖，适量摄入优质水产。',
    recipes: {
      breakfast: [
        {
          id: 'south-b1',
          name: '燕麦豆浆粥',
          ingredients: ['燕麦 30g', '糙米 20g', '无糖豆浆 200ml', '水煮蛋 1个'],
          calories: 290,
          tags: ['低GI', '顺滑'],
          method: '糙米燕麦煮至软烂，加入温豆浆调和。'
        },
        {
          id: 'south-b2',
          name: '全麦三明治',
          ingredients: ['全麦吐司 2片', '生菜 30g', '番茄片 30g', '鸡胸肉片 50g'],
          calories: 270,
          tags: ['快手', '低脂'],
          method: '鸡肉片水煮或煎熟，夹入蔬菜和全麦吐司，不额外抹酱。'
        },
        {
          id: 'south-b3',
          name: '紫薯 + 牛奶',
          ingredients: ['紫薯 150g', '低脂牛奶 250ml', '煮蛋 1个', '圣女果 5颗'],
          calories: 310,
          tags: ['花青素', '抗氧化'],
          method: '紫薯蒸熟，牛奶温热饮用，搭配水煮蛋和圣女果。'
        }
      ],
      lunch: [
        {
          id: 'south-l1',
          name: '糙米饭 + 清蒸鲈鱼',
          ingredients: ['糙米饭 100g', '清蒸鲈鱼 120g', '白灼菜心 150g', '冬瓜虾皮汤 1碗'],
          calories: 470,
          tags: ['优质蛋白', '低盐'],
          method: '鲈鱼清蒸淋少许蒸鱼豉油，菜心白灼。'
        },
        {
          id: 'south-l2',
          name: '藜麦饭 + 虾仁豆腐',
          ingredients: ['藜麦饭 100g', '虾仁 80g', '嫩豆腐 150g', '凉拌秋葵 100g'],
          calories: 450,
          tags: ['高蛋白', '低GI'],
          method: '虾仁清炒，豆腐焯水，秋葵凉拌。'
        },
        {
          id: 'south-l3',
          name: '杂粮饭 + 香菇鸡丁',
          ingredients: ['杂粮饭 100g', '香菇鸡丁 120g', '蒜蓉油麦菜 150g'],
          calories: 490,
          tags: ['控糖', '增鲜'],
          method: '鸡胸肉切丁与香菇同炒，油麦菜蒜蓉快炒。'
        }
      ],
      dinner: [
        {
          id: 'south-d1',
          name: '山药小米粥',
          ingredients: ['山药 80g', '小米 30g', '凉拌黄瓜 100g', '蒸鱼糕 50g'],
          calories: 330,
          tags: ['健脾', '低脂'],
          method: '山药小米同煮成粥，鱼糕清蒸。'
        },
        {
          id: 'south-d2',
          name: '魔芋丝 + 凉拌鸡丝',
          ingredients: ['魔芋丝 150g', '鸡丝 80g', '黄瓜丝 100g', '紫菜汤 1碗'],
          calories: 290,
          tags: ['低卡', '饱腹'],
          method: '魔芋丝焯水，鸡丝水煮撕成细丝，蔬菜凉拌。'
        },
        {
          id: 'south-d3',
          name: '荞麦面 + 番茄蛋',
          ingredients: ['荞麦面 80g', '番茄炒蛋 150g', '凉拌豆芽 100g'],
          calories: 360,
          tags: ['家常', '控糖'],
          method: '番茄炒蛋少油少糖，荞麦面煮熟过凉水。'
        }
      ]
    }
  },
  {
    id: 'northwest',
    name: '西北地区',
    description: '主食以小麦、杂粮为主，牛羊肉摄入较多；建议控制红肉总量，增加蔬菜，减少煎炸烧烤，多用炖煮。',
    recipes: {
      breakfast: [
        {
          id: 'nw-b1',
          name: '杂粮馕 + 奶茶',
          ingredients: ['杂粮馕 70g', '低脂奶茶（少盐）200ml', '水煮蛋 1个', '凉拌萝卜丝 100g'],
          calories: 330,
          tags: ['粗粮', '低盐'],
          method: '馕选择杂粮款，奶茶用低脂奶且少盐。'
        },
        {
          id: 'nw-b2',
          name: '燕麦小米粥',
          ingredients: ['燕麦 30g', '小米 30g', '南瓜 80g', '核桃 10g'],
          calories: 280,
          tags: ['暖胃', '低GI'],
          method: '燕麦小米南瓜同煮成粥，撒入核桃碎。'
        },
        {
          id: 'nw-b3',
          name: '全麦饼 + 酸奶',
          ingredients: ['全麦饼 80g', '无糖酸奶 150g', '黄瓜条 100g'],
          calories: 300,
          tags: ['高钙', '控糖'],
          method: '全麦饼烙制少油，酸奶选择无糖。'
        }
      ],
      lunch: [
        {
          id: 'nw-l1',
          name: '糙米饭 + 清炖羊肉',
          ingredients: ['糙米饭 100g', '清炖羊肉（瘦肉）80g', '凉拌黄瓜 150g', '番茄蛋汤 1碗'],
          calories: 500,
          tags: ['补蛋白', '少油'],
          method: '羊肉选用瘦肉清炖，撇去浮油，控制盐量。'
        },
        {
          id: 'nw-l2',
          name: '荞麦面 + 牛肉番茄',
          ingredients: ['荞麦面条 100g', '番茄炖牛肉 120g', '凉拌菠菜 150g'],
          calories: 480,
          tags: ['补铁', '低GI'],
          method: '牛肉切小块与番茄炖煮，荞麦面煮熟。'
        },
        {
          id: 'nw-l3',
          name: '藜麦饭 + 烤鸡胸',
          ingredients: ['藜麦饭 100g', '烤鸡胸肉 100g', '烤彩椒 100g', '酸奶酱 30g'],
          calories: 460,
          tags: ['低脂', '高蛋白'],
          method: '鸡胸肉少油烤制，彩椒同烤，酸奶选择无糖。'
        }
      ],
      dinner: [
        {
          id: 'nw-d1',
          name: '玉米碴粥 + 拌豆腐',
          ingredients: ['玉米碴粥 1小碗', '凉拌豆腐 150g', '凉拌芹菜 100g'],
          calories: 310,
          tags: ['粗粮', '低卡'],
          method: '玉米碴煮至软烂，豆腐和芹菜凉拌。'
        },
        {
          id: 'nw-d2',
          name: '莜面 + 凉拌鸡丝',
          ingredients: ['莜面 80g', '鸡丝 80g', '黄瓜丝 100g', '紫菜汤 1碗'],
          calories: 340,
          tags: ['粗粮', '控糖'],
          method: '莜面蒸熟晾凉，鸡丝水煮撕细，黄瓜凉拌。'
        },
        {
          id: 'nw-d3',
          name: '土豆泥 + 清炒虾仁',
          ingredients: ['土豆泥 100g（无黄油）', '清炒虾仁 80g', '凉拌西兰花 150g'],
          calories: 350,
          tags: ['低脂', '高纤维'],
          method: '土豆泥不加油脂，虾仁清炒，西兰花焯水凉拌。'
        }
      ]
    }
  },
  {
    id: 'southwest',
    name: '西南地区',
    description: '饮食多麻辣、重油；糖尿病患者建议减少辣椒油和动物油脂，多用蒸、煮、凉拌，增加蔬菜和杂粮比例。',
    recipes: {
      breakfast: [
        {
          id: 'sw-b1',
          name: '杂粮粥 + 蒸蛋',
          ingredients: ['杂粮粥 1小碗', '蒸蛋 1个', '凉拌黄瓜 100g'],
          calories: 290,
          tags: ['低油', '低GI'],
          method: '杂粮粥少糖，蒸蛋用少量酱油调味。'
        },
        {
          id: 'sw-b2',
          name: '全麦花卷 + 豆浆',
          ingredients: ['全麦花卷 80g', '无糖豆浆 250ml', '水煮蛋 1个'],
          calories: 320,
          tags: ['粗粮', '饱腹'],
          method: '花卷选择全麦，豆浆无糖。'
        },
        {
          id: 'sw-b3',
          name: '荞麦面片 + 蔬菜',
          ingredients: ['荞麦面片 80g', '小白菜 100g', '豆腐 80g'],
          calories: 280,
          tags: ['低GI', '清淡'],
          method: '荞麦面片煮熟，加入小白菜和豆腐，少油少盐。'
        }
      ],
      lunch: [
        {
          id: 'sw-l1',
          name: '糙米饭 + 清蒸鱼',
          ingredients: ['糙米饭 100g', '清蒸草鱼 120g', '蒜蓉空心菜 150g', '冬瓜汤 1碗'],
          calories: 470,
          tags: ['优质蛋白', '少油'],
          method: '草鱼清蒸，空心菜蒜蓉快炒，避免过多油脂。'
        },
        {
          id: 'sw-l2',
          name: '杂粮饭 + 白切鸡',
          ingredients: ['杂粮饭 100g', '白切鸡胸肉 120g', '凉拌木耳黄瓜 150g'],
          calories: 460,
          tags: ['低脂', '高蛋白'],
          method: '鸡胸肉白切，蘸料用醋和少量姜蒜汁。'
        },
        {
          id: 'sw-l3',
          name: '荞麦面 + 番茄牛腩',
          ingredients: ['荞麦面 100g', '番茄牛腩 100g', '凉拌豆芽 150g'],
          calories: 490,
          tags: ['控糖', '补铁'],
          method: '牛腩去油炖煮，番茄提鲜，荞麦面煮熟。'
        }
      ],
      dinner: [
        {
          id: 'sw-d1',
          name: '红薯 + 蒸蛋 + 拌菠菜',
          ingredients: ['蒸红薯 150g', '蒸蛋 1个', '凉拌菠菜 150g'],
          calories: 310,
          tags: ['粗粮', '低脂'],
          method: '红薯蒸熟，菠菜焯水凉拌。'
        },
        {
          id: 'sw-d2',
          name: '魔芋豆腐 + 凉拌鸡丝',
          ingredients: ['魔芋豆腐 150g', '鸡丝 80g', '黄瓜丝 100g', '紫菜汤 1碗'],
          calories: 270,
          tags: ['低卡', '饱腹'],
          method: '魔芋豆腐焯水，鸡丝水煮撕细，少油凉拌。'
        },
        {
          id: 'sw-d3',
          name: '小米粥 + 清炒虾仁 + 拌莴笋',
          ingredients: ['小米粥 1小碗', '清炒虾仁 80g', '凉拌莴笋 150g'],
          calories: 340,
          tags: ['清淡', '高蛋白'],
          method: '虾仁清炒，莴笋切丝焯水凉拌。'
        }
      ]
    }
  },
  {
    id: 'northeast',
    name: '东北地区',
    description: '主食以大米、杂粮为主，菜肴口味偏重、炖煮多；建议控制盐和酱油，增加粗粮和蔬菜，减少炖菜中的油脂。',
    recipes: {
      breakfast: [
        {
          id: 'ne-b1',
          name: '杂粮煎饼 + 豆浆',
          ingredients: ['杂粮煎饼 80g', '无糖豆浆 250ml', '水煮蛋 1个', '凉拌萝卜丝 100g'],
          calories: 320,
          tags: ['粗粮', '低盐'],
          method: '煎饼少油，豆浆无糖，萝卜丝少盐凉拌。'
        },
        {
          id: 'ne-b2',
          name: '燕麦粥 + 蒸南瓜',
          ingredients: ['燕麦粥 1小碗', '蒸南瓜 150g', '煮蛋 1个'],
          calories: 290,
          tags: ['低GI', '暖胃'],
          method: '燕麦煮粥，南瓜切块蒸熟。'
        },
        {
          id: 'ne-b3',
          name: '全麦馒头 + 牛奶',
          ingredients: ['全麦馒头 80g', '低脂牛奶 250ml', '凉拌黄瓜 100g'],
          calories: 300,
          tags: ['高钙', '控糖'],
          method: '全麦馒头蒸熟，牛奶温热饮用。'
        }
      ],
      lunch: [
        {
          id: 'ne-l1',
          name: '糙米饭 + 清蒸鱼',
          ingredients: ['糙米饭 100g', '清蒸鳕鱼 120g', '炖白菜豆腐 200g'],
          calories: 460,
          tags: ['优质蛋白', '少油'],
          method: '鳕鱼清蒸，白菜豆腐清炖少盐。'
        },
        {
          id: 'ne-l2',
          name: '杂粮饭 + 小鸡炖蘑菇',
          ingredients: ['杂粮饭 100g', '小鸡炖蘑菇（去皮）120g', '凉拌菠菜 150g'],
          calories: 500,
          tags: ['高蛋白', '低盐'],
          method: '鸡肉去皮炖煮，控制盐和酱油用量。'
        },
        {
          id: 'ne-l3',
          name: '荞麦面 + 酱牛肉',
          ingredients: ['荞麦面 100g', '酱牛肉（瘦）80g', '凉拌黄瓜丝 150g'],
          calories: 470,
          tags: ['补铁', '控糖'],
          method: '荞麦面煮熟，酱牛肉选择瘦肉部位。'
        }
      ],
      dinner: [
        {
          id: 'ne-d1',
          name: '玉米碴粥 + 拌豆腐 + 拌海带',
          ingredients: ['玉米碴粥 1小碗', '拌豆腐 150g', '拌海带丝 100g'],
          calories: 300,
          tags: ['粗粮', '低卡'],
          method: '玉米碴煮粥，豆腐和海带凉拌。'
        },
        {
          id: 'ne-d2',
          name: '蒸红薯 + 清炒虾仁 + 拌芹菜',
          ingredients: ['蒸红薯 150g', '清炒虾仁 80g', '凉拌芹菜 150g'],
          calories: 330,
          tags: ['低脂', '高纤维'],
          method: '红薯蒸熟，虾仁清炒，芹菜焯水凉拌。'
        },
        {
          id: 'ne-d3',
          name: '燕麦粥 + 鸡丝拌菜',
          ingredients: ['燕麦粥 1小碗', '鸡丝 80g', '凉拌生菜 150g'],
          calories: 310,
          tags: ['清淡', '高蛋白'],
          method: '燕麦煮粥，鸡丝水煮撕细，生菜洗净凉拌。'
        }
      ]
    }
  }
]

/**
 * 获取所有地区
 */
function getRegions() {
  return regions
}

/**
 * 根据地区 ID 获取该地区数据
 */
function getRegionById(regionId) {
  return regions.find(item => item.id === regionId) || regions[0]
}

/**
 * 获取所有食谱（平铺数组，供转盘使用）
 */
function getAllRecipes() {
  const list = []
  regions.forEach(region => {
    ['breakfast', 'lunch', 'dinner'].forEach(meal => {
      region.recipes[meal].forEach(recipe => {
        list.push({
          ...recipe,
          regionId: region.id,
          regionName: region.name,
          mealType: meal,
          mealName: meal === 'breakfast' ? '早餐' : meal === 'lunch' ? '午餐' : '晚餐'
        })
      })
    })
  })
  return list
}

/**
 * 获取指定地区的食谱
 */
function getRecipesByRegion(regionId) {
  const region = getRegionById(regionId)
  return region ? region.recipes : null
}

module.exports = {
  getRegions,
  getRegionById,
  getAllRecipes,
  getRecipesByRegion
}
