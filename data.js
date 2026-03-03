export const questions = [

  { id: 1, text: "当家里来了陌生客人的时候，它的第一反应是？", options: [
      { text: "摇着尾巴或好奇地凑过去闻，甚至讨摸摸", dim: "S", val: 1 },
      { text: "先躲在远处观察，或者保持礼貌但疏离的距离", dim: "S", val: 0 }
  ]},
  { id: 2, text: "在户外或走廊听到其他动物的声音时？", options: [
      { text: "表现得兴奋，想要冲过去一探究竟", dim: "S", val: 1 },
      { text: "停下脚步，警惕地竖起耳朵观察四周", dim: "S", val: 0 }
  ]},
  { id: 3, text: "带它去一个新的社交场所（如宠物友好餐厅）时？", options: [
      { text: "很快就能融入，四处巡视像“社交名媛”", dim: "S", val: 1 },
      { text: "贴着主人的腿或待在包里，很久才敢迈出第一步", dim: "S", val: 0 }
  ]},
  { id: 4, text: "面对你的互动邀请（如呼唤名字或拿玩具）？", options: [
      { text: "只要有动静就秒回，表现出极高的互动意愿", dim: "S", val: 1 },
      { text: "只有心情好的时候才理你，有时只是动动耳朵", dim: "S", val: 0 }
  ]},

  { id: 5, text: "家里突然响起吸尘器或吹风机的声音时？", options: [
      { text: "泰然自若，甚至敢走过去闻闻这个怪东西", dim: "V", val: 1 },
      { text: "瞬间原地起跳或飞速逃离现场，寻找隐蔽处", dim: "V", val: 0 }
  ]},
  { id: 6, text: "搬家或改变家具布局后，它的适应速度是？", options: [
      { text: "几乎没影响，该吃吃该喝喝", dim: "V", val: 1 },
      { text: "变得焦虑，可能会食欲下降或长时间躲起来", dim: "V", val: 0 }
  ]},
  { id: 7, text: "当你因为心情不好而大声说话或情绪激动时？", options: [
      { text: "没什么反应，甚至还想过来找你玩", dim: "V", val: 1 },
      { text: "能敏锐捕捉到压力，表现得不知所措或小心翼翼", dim: "V", val: 0 }
  ]},
  { id: 8, text: "在日常例行公事（如洗澡、剪指甲）中的表现？", options: [
      { text: "情绪平稳，虽然不喜欢但能忍受", dim: "V", val: 1 },
      { text: "极度抗拒，瞳孔放大，甚至出现生理性发抖", dim: "V", val: 0 }
  ]},

  { id: 9, text: "当你在家办公或看书时，它通常待在哪里？", options: [
      { text: "必须挤在你的腿上、键盘上或视线中心", dim: "A", val: 1 },
      { text: "在同一个房间，但保持一段“社交距离”", dim: "A", val: 0 }
  ]},
  { id: 10, text: "你准备出门上班，拿起钥匙的那一刻？", options: [
      { text: "表现得非常委屈，甚至挡在门口不让走", dim: "A", val: 1 },
      { text: "看你一眼，继续睡它的午觉", dim: "A", val: 0 }
  ]},
  { id: 11, text: "你下家回家打开门的那一刻？", options: [
      { text: "疯狂欢迎，仿佛分开了半个世纪", dim: "A", val: 1 },
      { text: "悠闲地伸个懒腰，慢吞吞地过来巡视", dim: "A", val: 0 }
  ]},
  { id: 12, text: "当它感到害怕或不安时，它的第一选择是？", options: [
      { text: "寻找你的怀抱，钻进你的衣服里", dim: "A", val: 1 },
      { text: "寻找家里的“安全角落”躲藏", dim: "A", val: 0 }
  ]}
];

export const archetypes = {
    "111": {
        name: "社牛小太阳",
        en: "The Social Star",
        tags: ["热情", "钝感", "粘人精"],
        img: "https://r2-bucket.flowith.net/f/2f2636c2547280be/social_star_pet_illustration_index_0%401024x1024.jpeg",
        desc: "它是宠物界的“e人”天花板。对世界充满了无差别的善意，仿佛从未受过伤害。它拥有极高的心理韧性，即便被训斥也能在三秒后满血复活。",
        tips: "多给它高质量的玩耍时间，它最害怕被冷落。",
        quote: "它的世界没有阴影，因为你就是它的太阳。"
    },
    "110": {
        name: "潇洒大玩家",
        en: "The Free Spirit",
        tags: ["好奇", "勇敢", "独行侠"],
        img: "https://r2-bucket.flowith.net/f/eb24b4dbaaa29375/free_spirit_pet_illustration_index_1%401024x1024.jpeg",
        desc: "它是个天生的探险家，对一切新鲜事物充满好奇。它不需要时刻粘着你，更喜欢在花园或角落里寻找自己的宝藏。",
        tips: "定期更换玩具和探索地点，满足它的好奇心。",
        quote: "世界这么大，它想带你去看看。"
    },
    "101": {
        name: "粘人小戏精",
        en: "The Drama Queen",
        tags: ["敏感", "热烈", "求关注"],
        img: "https://r2-bucket.flowith.net/f/e5520aea6f0de18a/drama_queen_pet_illustration_index_2%401024x1024.jpeg",
        desc: "它非常热烈但心思细腻。会通过各种“抓马”行为博取你的关注，比如故意弄倒杯子或发出奇怪的叫声。",
        tips: "它是情感的接收器，请多给它温和的回应。",
        quote: "它所有的努力，都是为了让你看它一眼。"
    },
    "100": {
        name: "勇猛冒险家",
        en: "The Brave Explorer",
        tags: ["冲动", "警觉", "自主性"],
        img: "https://r2-bucket.flowith.net/f/39684a21ff8b2c25/brave_explorer_pet_illustration_index_3%401024x1024.jpeg",
        desc: "性格张扬且极具警觉性。它可能会在发现新大陆时异常兴奋，同时也拥有极强的保护领地意识。",
        tips: "训练重点在于边界感，防止过度兴奋产生破坏行为。",
        quote: "它是家里的守护者，也是永远的先锋官。"
    },
    "011": {
        name: "忠诚守护者",
        en: "The Loyal Guard",
        tags: ["稳重", "内敛", "深情"],
        img: "https://r2-bucket.flowith.net/f/3a86fbd1aa6968f8/loyal_guard_3d_claymorphism_illustration_index_4%401024x1024.jpeg",
        desc: "不轻易表露情感，但爱得极深。它会默默守在你的脚边，用这种稳重的力量给你最坚实的安全感。",
        tips: "虽然它不说，但定期的抚摸和奖励对它很重要。",
        quote: "陪伴，就是它对你最长情的告白。"
    },
    "010": {
        name: "高冷禅师",
        en: "The Zen Master",
        tags: ["冷静", "从容", "边界感"],
        img: "https://r2-bucket.flowith.net/f/a75c965d95c1dbaa/zen_master_pet_meditation_index_5%401024x1024.jpeg",
        desc: "它像是活了三辈子的哲学家，优雅从容。它不需要时刻粘着你，因为它对这段关系有十足的信心。",
        tips: "尊重它的“独处时间”，不要强行搂抱。",
        quote: "不远不近，就是它爱你的最舒适距离。"
    },
    "001": {
        name: "敏感小天使",
        en: "The Fragile Angel",
        tags: ["胆小", "依恋", "共情力"],
        img: "https://r2-bucket.flowith.net/f/f4352758f27b44b7/fragile_angel_pet_illustration_index_6%401024x1024.jpeg",
        desc: "它拥有一颗玻璃心，对环境变化异常敏感。它是天生的“共情者”，能敏锐察觉你的悲伤并试图安慰你。",
        tips: "建立固定的生活节律，可预测的环境能大幅降低焦虑。",
        quote: "它是掉落凡间的精灵，需要你温柔悉心珍藏。"
    },
    "000": {
        name: "神秘隐士",
        en: "The Mysterious Hermit",
        tags: ["孤傲", "警惕", "自律"],
        img: "https://r2-bucket.flowith.net/f/f18b649ee3f42b36/mysterious_hermit_pet_illustration_index_7%401024x1024.jpeg",
        desc: "它是难以琢磨的影子。观察世界但不参与，警惕一切突如其来的变化，只在最幽深的时刻展现柔情。",
        tips: "给它一个半封闭的避难所，那是它的安全区。",
        quote: "了解它的过程，是一场终身的解谜游戏。"
    }
};
