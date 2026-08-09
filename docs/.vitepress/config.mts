import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "澳洲大学留学指南",
  description: "全面解析澳洲大学的硬核教程。",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
    ],

    sidebar: [
      {
        text: '导读',
        items: [
          { text: '使用说明', link: '/' },
        ],
      },
      {
        text: '<b>§1</b> 学制、预算与前期规划',
        collapsed: true,
        items: [
          { text: '学制、预算与前期规划', link: '/ch1' },
          { text: '澳洲学制与教育体系', link: '/ch1#1-1' },
          { text: '学期、学分与退课成本', link: '/ch1#1-2' },
          { text: 'DIY 申请与中介选择', link: '/ch1#1-3' },
          { text: '预算与倒排时间线', link: '/ch1#1-4' },
        ]
      },
      {
        text: '<b>§2</b> 申请路径、衔接课程与录取机制',
        collapsed: true,
        items: [
          { text: '申请路径、衔接课程与录取机制', link: '/ch2' },
          { text: '高中毕业生申请路径', link: '/ch2#2-1' },
          { text: '高二学生申请路径：预科 Foundation', link: '/ch2#2-2' },
          { text: '专科毕业生申请路径：专升本与学分减免', link: '/ch2#2-3' },
          { text: '本科在读转学路径', link: '/ch2#2-4' },
          { text: '授课型硕士与 GC/GD 路径', link: '/ch2#2-5' },
          { text: '语言班', link: '/ch2#2-6' },
          { text: '达标录取、竞争录取与 Offer 机制', link: '/ch2#2-7' },
          { text: '合作办学与国际预科的风险识别', link: '/ch2#2-8' },
        ]
      },
      {
        text: '<b>§3</b> 录取、职业注册与移民路径',
        collapsed: true,
        items: [
          { text: '录取、职业注册与移民路径', link: '/ch3' },
          { text: '达标录取与竞争录取', link: '/ch3#3-1' },
          { text: '入学要求、执业注册与职业评估', link: '/ch3#3-2' },
          { text: '留学生常见签证类型', link: '/ch3#3-3' },
          { text: '189、190、491 与 186', link: '/ch3#3-4' },
          { text: '签证结果申诉', link: '/ch3#3-5' },
          { text: '学校排名与移民没有直接关系', link: '/ch3#3-6' },
          { text: '非法途径入境与豁免传闻', link: '/ch3#3-7' },
        ]
      },
      {
        text: '<b>§4</b> 申请实务：邮件沟通、材料准备与 AI 使用',
        collapsed: true,
        items: [
          { text: '申请实务：邮件沟通、材料准备与 AI 使用', link: '/ch4' },
          { text: '邮件沟通与邮箱管理', link: '/ch4#4-1' },
          { text: 'PDF 格式与文件命名', link: '/ch4#4-2' },
          { text: '核心申请材料', link: '/ch4#4-3' },
          { text: '材料翻译与公证', link: '/ch4#4-4' },
          { text: 'AI 辅助留学的使用条件', link: '/ch4#4-5' },
        ]
      },
      {
        text: '<b>§5</b> 学生签证（Visa 500）申请与材料准备',
        collapsed: true,
        items: [
          { text: '学生签证（Visa 500）申请与材料准备', link: '/ch5' },
          { text: 'Visa 500 的基本定义', link: '/ch5#5-1' },
          { text: '材料清单为何变化', link: '/ch5#5-2' },
          { text: '签证代理的作用', link: '/ch5#5-3' },
          { text: 'GS（Genuine Student）要求', link: '/ch5#5-4' },
          { text: '签证材料清单', link: '/ch5#5-5' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/chenzhi-liu/australia-study-guide' }
    ]
  }
})
