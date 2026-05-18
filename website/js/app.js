/* ═══════════════════════════════════════════════════
   极简严明・求职避坑指南 - 配套交互网站 (JS)
   ═══════════════════════════════════════════════════ */

// ── Data ────────────────────────────────────────────
const GUIDE_DATA = {
  "parts": [
    {
      "id": 1,
      "icon": "🔍",
      "title": "求职前期：岗位筛选 & 投递避坑",
      "desc": "虚假岗位、黑中介、平台坑点、信息泄露、付费内推",
      "topics": [
        "虚假招聘识别",
        "黑中介",
        "平台坑点",
        "简历泄露",
        "付费内推"
      ],
      "content": [
        {
          "title": "虚假招聘岗位识别",
          "items": [
            {
              "type": "heading",
              "text": "高频虚假岗位特征清单"
            },
            {
              "type": "subheading",
              "text": "特征一：薪资远超行业正常水平"
            },
            {
              "type": "text",
              "text": "同岗位市场价 8K-12K，他写 20K-35K。标记为“急招”“高薪”“轻松月入过万”。查行业薪资 → 脉脉/看准/OfferShow 对比，高于市场价 50% 以上直接标红。"
            },
            {
              "type": "subheading",
              "text": "特征二：门槛过低 + 回报过高"
            },
            {
              "type": "text",
              "text": "“无经验可做”“不限学历”“不限专业” + “月薪 2 万+”。“小白也能做”“三天上手月入过万”。逻辑检验：如果一个岗位门槛这么低却能赚这么多，为什么还要打广告招人？"
            },
            {
              "type": "subheading",
              "text": "特征三：岗位描述含糊不清"
            },
            {
              "type": "text",
              "text": "只写“高薪”“前景好”“晋升快”，不写具体工作内容。职责描述极短（1-2行），全是福利描述。JD 字数少于 200 字且无具体技能要求的 → 直接跳过。"
            },
            {
              "type": "subheading",
              "text": "特征四：联系人身份可疑"
            },
            {
              "type": "text",
              "text": "不是 HR/部门负责人，而是“经理”“总监”直接联系。对方用私人手机/个人微信联系，非企业邮箱/企业微信。主动加你后马上要简历/约面试，无任何岗位沟通。"
            },
            {
              "type": "subheading",
              "text": "特征五：面试邀请过于急切"
            },
            {
              "type": "text",
              "text": "简历刚投（甚至没投）就打电话催面试。不筛选简历直接说“你非常合适”。要求立即面试，不接受延迟。面试时间安排在非工作时间（晚 8 点后、周末）。"
            },
            {
              "type": "case",
              "text": "案例 1：某求职者收到“高薪文员”岗位邀约，薪资 8K（市场价 4-5K），面试时被要求先交 3800 元“培训费”，承诺转正后退还。交钱后公司失联。"
            },
            {
              "type": "case",
              "text": "案例 2：某应届生投递“产品助理”岗位，面试全程不谈业务，只推销“付费内训课程”，费用 2.8 万，诱导办理分期贷。"
            }
          ]
        },
        {
          "title": "招聘中介/猎头/第三方外包避坑",
          "items": [
            {
              "type": "heading",
              "text": "正规猎头 vs 黑中介鉴别"
            },
            {
              "type": "table",
              "headers": [
                "维度",
                "正规猎头",
                "黑中介"
              ],
              "rows": [
                [
                  "收费对象",
                  "向企业收费",
                  "向求职者收费"
                ],
                [
                  "联系方式",
                  "企业邮箱/领英",
                  "个人微信/QQ"
                ],
                [
                  "推荐流程",
                  "先沟通意愿→发 JD→确认后推",
                  "直接要简历，不问意愿"
                ],
                [
                  "专业度",
                  "熟悉行业，能提供有效建议",
                  "话术模板，对答模糊"
                ],
                [
                  "后续跟进",
                  "面试后有反馈",
                  "投完就没消息"
                ]
              ]
            },
            {
              "type": "heading",
              "text": "第三方外包/劳务派遣识别"
            },
            {
              "type": "text",
              "text": "外包公司常用话术：“我们是大厂合作伙伴”“在百度/阿里/腾讯项目上工作”“属于项目制用工”“先进来干，后面转正式”。"
            },
            {
              "type": "subheading",
              "text": "真相核查三步"
            },
            {
              "type": "text",
              "text": "1. 查合同主体：合同上的公司名 ≠ 实际工作的公司名 → 外包"
            },
            {
              "type": "text",
              "text": "2. 查社保缴纳主体：社保由 A 公司交，你在 B 公司上班 → 派遣/外包"
            },
            {
              "type": "text",
              "text": "3. 查工牌/邮箱：工牌上写“合作方”、邮箱后缀不是主体公司 → 外包"
            },
            {
              "type": "warning",
              "text": "不管外包说得再好，你的劳动合同签给谁，谁才是你法律意义上的雇主。出了事外包公司和大厂之间可以互相推诿。"
            }
          ]
        },
        {
          "title": "平台专属坑点",
          "items": [
            {
              "type": "heading",
              "text": "Boss 直聘"
            },
            {
              "type": "text",
              "text": "“已读不回”正常现象，HR 日均接收几百份简历。薪资虚标最严重，标的薪资区间实际给的一般是下限甚至更低。要求先发 JD 详细版再决定是否面试。"
            },
            {
              "type": "heading",
              "text": "智联招聘 & 前程无忧"
            },
            {
              "type": "text",
              "text": "简历默认公开会被所有企业看到，包括诈骗公司。群发面试邀请不代表被选中。关闭简历公开/仅投递企业可见。"
            },
            {
              "type": "heading",
              "text": "小红书/抖音/微博"
            },
            {
              "type": "text",
              "text": "野生招聘泛滥，个人发帖招人无企业认证。“内推”变收费，收了钱就没下文。社交平台看到招聘 → 先去企查查/天眼查核实公司主体。"
            },
            {
              "type": "heading",
              "text": "58 同城/赶集网"
            },
            {
              "type": "text",
              "text": "黑中介重灾区，尤其是销售、客服、司机、普工类岗位。交费名目最多（服装费、体检费、押金）。要求提前交任何费用的 → 一律拉黑。"
            }
          ]
        },
        {
          "title": "简历投递 & 信息泄露避坑",
          "items": [
            {
              "type": "heading",
              "text": "简历脱敏要点"
            },
            {
              "type": "text",
              "text": "1. 不要写身份证号、家庭具体住址、家人联系方式、银行卡号。2. 手机号用“138****1234”格式（面试通过再给完整）。3. 求职用一个专门邮箱，和私人邮箱分开。4. 不传证件照/身份证/学历证扫描件。5. 找到工作后第一时间撤回所有平台的简历。"
            }
          ]
        },
        {
          "title": "付费内推/花钱买 offer 骗局",
          "items": [
            {
              "type": "warning",
              "text": "任何要求先交钱/办贷款的招聘，100% 是骗子。正规内推不需要付费，内推是员工福利。承诺“包过面试”的 100% 是骗局。"
            },
            {
              "type": "table",
              "headers": [
                "层级",
                "套路",
                "金额",
                "结果"
              ],
              "rows": [
                [
                  "第一层",
                  "纯骗钱，收钱跑路",
                  "5000-20000",
                  "钱没了"
                ],
                [
                  "第二层",
                  "收钱后帮你投简历（你自己也能投）",
                  "3000-10000",
                  "浪费钱"
                ],
                [
                  "第三层",
                  "安排面试但不保证结果",
                  "8000-30000",
                  "面试被刷不退钱"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "icon": "🎯",
      "title": "面试环节：话术、公司、环境避坑",
      "desc": "陷阱问题、培训贷、试用期套路、PUA 话术",
      "topics": [
        "陷阱话术",
        "公司考察",
        "培训贷",
        "试用期套路",
        "五险一金"
      ],
      "content": [
        {
          "title": "面试高频陷阱问题 & 反套路回答",
          "items": [
            {
              "type": "heading",
              "text": "薪资相关问题"
            },
            {
              "type": "text",
              "text": "Q: “你期望薪资是多少？” → 标准应答：“根据岗位市场水平和我的能力，我期望在 X 到 Y 之间。贵司对这个岗位的预算是多少？” 核心原则：永远让对方先出价。"
            },
            {
              "type": "subheading",
              "text": "离职原因"
            },
            {
              "type": "text",
              "text": "Q: “为什么从上家公司离职？” → 绝对不要骂前公司/前领导。标准应答：“在上家学到了很多，但希望有更大的发展空间/更符合我职业规划的方向。” 把原因归结为“发展需求”而非“被迫离开”。"
            },
            {
              "type": "subheading",
              "text": "婚育/个人隐私问题"
            },
            {
              "type": "text",
              "text": "Q: “结婚了吗/有男朋友吗/打算什么时候要孩子？” 法律层面：公司问这个涉嫌就业歧视（《妇女权益保障法》第 43 条明确禁止）。标准应答：“目前专注事业发展，短期内没有这方面的计划。” 面试官问这种问题说明公司文化有问题。"
            },
            {
              "type": "subheading",
              "text": "加班试探"
            },
            {
              "type": "text",
              "text": "Q: “你能接受加班吗？” → 标准应答：“如果是项目紧急的情况可以接受，但我更注重工作效率。想问下贵司的加班频率和加班政策是怎样的？” 重点是反问对方的加班政策。"
            }
          ]
        },
        {
          "title": "培训贷/岗前付费/考证收费骗局",
          "items": [
            {
              "type": "heading",
              "text": "培训贷全流程"
            },
            {
              "type": "text",
              "text": "Step 1 高薪诱惑 → Step 2 面试打压说你能力不够 → Step 3 引导贷款办分期 → Step 4 签培训合同（不是劳动合同）→ Step 5 培训无价值，不包就业，贷款自己还。"
            },
            {
              "type": "warning",
              "text": "培训费 1 万-5 万，诱导在“度小满”“分期乐”贷款。承诺“包就业”“月薪过万”。任何要求你先交钱/办贷款的招聘，100% 是骗子。"
            },
            {
              "type": "heading",
              "text": "考证收费骗局"
            },
            {
              "type": "text",
              "text": "正规从业资格证（教资、法考等）都需要国家统一考试，没有“内部包过”。查到要求的证 → 去人社部官网查是否在国家职业资格目录中。"
            }
          ]
        },
        {
          "title": "试用期常见违法操作",
          "items": [
            {
              "type": "table",
              "headers": [
                "违法操作",
                "法律规定",
                "你的应对"
              ],
              "rows": [
                [
                  "试用期超过法定期限",
                  "合同期限对应上限（详见第三部分）",
                  "拒绝签字"
                ],
                [
                  "试用期不交社保",
                  "入职 30 天内必须缴",
                  "明确要求缴纳"
                ],
                [
                  "试用期工资过低",
                  "不低于正式工资 80%",
                  "要求按 80% 以上计算"
                ],
                [
                  "试用期随意辞退",
                  "需证明不符合录用条件",
                  "要求书面说明"
                ],
                [
                  "试用期不签合同",
                  "入职 1 个月内必须签",
                  "可主张双倍工资"
                ]
              ]
            }
          ]
        },
        {
          "title": "画大饼话术翻译",
          "items": [
            {
              "type": "table",
              "headers": [
                "面试官说",
                "实际翻译"
              ],
              "rows": [
                [
                  "我们准备上市了",
                  "可能 5 年后，也可能永远不会"
                ],
                [
                  "股权激励",
                  "大概率是空气，离职时作废"
                ],
                [
                  "晋升空间大",
                  "没人离职，你永远升不上去"
                ],
                [
                  "扁平化管理",
                  "没有管理，没有制度，一团乱"
                ],
                [
                  "弹性工作制",
                  "上班弹性，下班更弹性"
                ],
                [
                  "我们像一家人",
                  "用家庭责任绑架你的工作"
                ]
              ]
            }
          ]
        },
        {
          "title": "五险一金基础速查",
          "items": [
            {
              "type": "table",
              "headers": [
                "项目",
                "公司缴",
                "个人缴",
                "最低基数"
              ],
              "rows": [
                [
                  "养老保险",
                  "16%",
                  "8%",
                  "社平工资 60%"
                ],
                [
                  "医疗保险",
                  "8%（各地不同）",
                  "2%",
                  "社平工资 60%"
                ],
                [
                  "失业保险",
                  "0.5%",
                  "0.5%",
                  "社平工资 60%"
                ],
                [
                  "工伤保险",
                  "0.2%-1.9%",
                  "0%",
                  "实际工资"
                ],
                [
                  "生育保险",
                  "0.5%-1%",
                  "0%",
                  "实际工资"
                ],
                [
                  "住房公积金",
                  "5%-12%",
                  "5%-12%",
                  "各地不同"
                ]
              ]
            },
            {
              "type": "tip",
              "text": "试用期不缴社保是违法的，口头承诺的薪资 = 没有承诺。薪资要看合同上的基本工资，不要被拆分手段欺骗。"
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "icon": "⚖️",
      "title": "Offer & 劳动合同：法律层面致命避坑",
      "desc": "合同 10 条红线、竞业协议、外包大坑",
      "topics": [
        "Offer 真假",
        "合同 10 条红线",
        "试用期规则",
        "社保公积金",
        "竞业协议",
        "外包派遣"
      ],
      "content": [
        {
          "title": "Offer 真假辨别",
          "items": [
            {
              "type": "heading",
              "text": "正规 offer 特征"
            },
            {
              "type": "text",
              "text": "企业官方邮箱发送（@公司域名，不是 @qq.com/@163.com）。使用公司正式模板，有公司 logo。内容包含岗位、薪资结构、入职时间、试用期、联系方式。"
            },
            {
              "type": "heading",
              "text": "假 offer 特征"
            },
            {
              "type": "text",
              "text": "个人微信/QQ/短信发来的图片或文字。没有公章或 HR 签名。薪资异常高。要求先交钱/办入职手续。"
            },
            {
              "type": "warning",
              "text": "口头 offer 不具备法律效力。口头承诺的薪资、福利、晋升路径，只要没写进书面文件就是无效的。Offer 上没有写的 = 没有承诺。"
            }
          ]
        },
        {
          "title": "劳动合同必看 10 条红线",
          "items": [
            {
              "type": "heading",
              "text": "红线 1：合同主体与面试公司不一致"
            },
            {
              "type": "text",
              "text": "查合同甲方公司名 → 企查查核对 → 是否和面试公司一致。不一致 = 99% 是外包/劳务派遣。"
            },
            {
              "type": "heading",
              "text": "红线 2：合同类型错误"
            },
            {
              "type": "text",
              "text": "劳动合同（正式用工）✅、劳务合同（退休返聘/兼职）❌、合作协议（逃社保逃税）❌。标题写“劳务合同”或“合作协议”的，要求改签劳动合同。"
            },
            {
              "type": "heading",
              "text": "红线 3：薪资拆分不清晰"
            },
            {
              "type": "text",
              "text": "合同必须写明基本工资、绩效工资、补贴津贴、年终奖/13 薪。如果只写一个总数或只写最低工资标准 → 要求补充明细。"
            },
            {
              "type": "heading",
              "text": "红线 4：工作地点过于宽泛"
            },
            {
              "type": "text",
              "text": "“工作地点：全国/华东区/根据公司安排” = 公司可以随意调你去偏远地区，你不去算你拒不到岗。必须写明具体地址。"
            },
            {
              "type": "heading",
              "text": "红线 5：工作时间不明确"
            },
            {
              "type": "text",
              "text": "标准工时制（每天 8 小时，每周 40 小时）需要明确。综合计算工时制和不定时工作制需要劳动局审批，不是公司想用就用。"
            },
            {
              "type": "heading",
              "text": "红线 6：试用期条款不合法"
            },
            {
              "type": "text",
              "text": "合同 3 个月以下不能设试用期；3 个月-1 年试用期 ≤ 1 个月；1 年-3 年 ≤ 2 个月；3 年以上/无固定期限 ≤ 6 个月。试用期包含在合同期限内。单独签“试用期合同”不合法。"
            },
            {
              "type": "heading",
              "text": "红线 7：违约金条款"
            },
            {
              "type": "text",
              "text": "法律上只有两种情况下公司可以要求你赔违约金：1) 公司花钱送你出去培训（有发票、有培训协议）；2) 签订了竞业限制协议（离职后公司每月要给补偿金）。其他一切违约金条款 = 无效。"
            },
            {
              "type": "heading",
              "text": "红线 8：空白合同/阴阳合同"
            },
            {
              "type": "text",
              "text": "签合同时薪资写 5K，口头说“实际上给你 10K，剩下的私下发” → 阴阳合同。空白的地方不签字；合同要一式两份，自己留原件。"
            },
            {
              "type": "heading",
              "text": "红线 9：竞业限制条款过宽"
            },
            {
              "type": "text",
              "text": "竞业限制最长 2 年，限制范围必须具体，离职后公司每月要支付补偿金（不低于离职前 12 个月平均工资的 30%）。公司连续 3 个月不给补偿 → 竞业协议自动解除。"
            },
            {
              "type": "heading",
              "text": "红线 10：合同解除条款"
            },
            {
              "type": "text",
              "text": "注意公司单方解除的法定条件、赔偿标准（N、N+1、2N 的区别）。你的离职通知期：试用期 3 天，正式员工 30 天。"
            },
            {
              "type": "warning",
              "text": "以上 10 条是全文最核心内容！签合同前务必逐条核对，能规避 90% 以上的劳动纠纷。"
            }
          ]
        },
        {
          "title": "社保公积金缴纳坑",
          "items": [
            {
              "type": "text",
              "text": "高频坑：试用期不交社保（违法）、按最低基数缴纳（最常见违规）、不缴公积金（违法）。"
            },
            {
              "type": "tip",
              "text": "维权方法：社保不缴打 12333（当地人社局），公积金不缴打 12329。建议找到下家后再投诉。"
            }
          ]
        },
        {
          "title": "外包/劳务派遣/第三方用工大坑",
          "items": [
            {
              "type": "table",
              "headers": [
                "维度",
                "正式合同",
                "劳务派遣",
                "项目外包"
              ],
              "rows": [
                [
                  "合同主体",
                  "实际工作公司",
                  "派遣公司",
                  "外包公司"
                ],
                [
                  "管理方",
                  "公司直接管理",
                  "用工单位管理",
                  "外包公司管理"
                ],
                [
                  "社保缴纳",
                  "实际工作公司",
                  "派遣公司",
                  "外包公司"
                ],
                [
                  "稳定性",
                  "高",
                  "低",
                  "低"
                ],
                [
                  "法律保护",
                  "全面",
                  "有限",
                  "有限"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "icon": "🛡️",
      "title": "入职后：职场压榨 & 权益维护",
      "desc": "加班、降薪、辞退赔偿、劳动仲裁",
      "topics": [
        "无偿加班",
        "绩效克扣",
        "辞退赔偿",
        "仲裁流程"
      ],
      "content": [
        {
          "title": "加班费计算（劳动法第 44 条）",
          "items": [
            {
              "type": "table",
              "headers": [
                "加班类型",
                "加班费标准"
              ],
              "rows": [
                [
                  "工作日加班（超 8 小时）",
                  "工资的 150%"
                ],
                [
                  "休息日加班（不能补休）",
                  "工资的 200%"
                ],
                [
                  "法定节假日加班",
                  "工资的 300%（不能以补休代替）"
                ]
              ]
            },
            {
              "type": "text",
              "text": "标准工时制：每天 ≤ 8 小时，每周 ≤ 40 小时，每周至少休息 1 天。"
            },
            {
              "type": "tip",
              "text": "休息日加班公司可以安排补休代替加班费。但法定节假日（春节/国庆等）加班必须给 300% 工资，不能以补休代替。"
            }
          ]
        },
        {
          "title": "辞退赔偿标准速查",
          "items": [
            {
              "type": "table",
              "headers": [
                "情形",
                "赔偿标准",
                "法律依据"
              ],
              "rows": [
                [
                  "协商一致解除",
                  "N",
                  "第 36 条"
                ],
                [
                  "不能胜任工作（经培训/调岗仍不能）",
                  "N+1",
                  "第 40 条"
                ],
                [
                  "医疗期满不能从事原工作",
                  "N+1",
                  "第 40 条"
                ],
                [
                  "客观情况重大变化",
                  "N+1",
                  "第 40 条"
                ],
                [
                  "经济性裁员",
                  "N",
                  "第 41 条"
                ],
                [
                  "违法解除",
                  "2N",
                  "第 87 条"
                ],
                [
                  "员工主动辞职",
                  "0",
                  "—"
                ]
              ]
            },
            {
              "type": "subheading",
              "text": "N 的计算方式"
            },
            {
              "type": "text",
              "text": "N = 在本单位工作的年限。满 1 年 = 1 个月工资；满 6 个月不满 1 年 = 1 个月；不满 6 个月 = 0.5 个月。月工资 = 离职前 12 个月平均工资（含奖金、补贴、加班费）。N+1 中的“1” = 代通知金（公司没有提前 30 天通知）。"
            }
          ]
        },
        {
          "title": "劝退逼离应对策略",
          "items": [
            {
              "type": "heading",
              "text": "常见逼离手段"
            },
            {
              "type": "text",
              "text": "1. 调岗到偏远/不相关岗位 2. 定不可能完成的 KPI 3. 取消工作权限 4. 冷暴力不安排工作 5. 公开批评/孤立"
            },
            {
              "type": "heading",
              "text": "应对三步"
            },
            {
              "type": "text",
              "text": "第一步 — 不主动辞职：绝对不主动提离职，不签“离职申请书”，正常打卡上班。第二步 — 收集证据：合同、工资单、考勤记录、绩效评估、调岗/降薪通知、沟通录音。第三步 — 依法维权：公司违法解除要 2N；不解除但不安排工作 → 发函要求提供劳动条件 → 再以“未提供劳动条件”解除 → 要求 N 赔偿。"
            }
          ]
        },
        {
          "title": "劳动仲裁极简 5 步流程",
          "items": [
            {
              "type": "heading",
              "text": "Step 1 — 收集证据"
            },
            {
              "type": "text",
              "text": "劳动合同、offer、工资单、考勤记录、微信聊天截图、邮件、银行流水、录音（劳动争议中通常采纳）。"
            },
            {
              "type": "heading",
              "text": "Step 2 — 确定诉求"
            },
            {
              "type": "text",
              "text": "要什么：欠薪？赔偿金？补缴社保？金额计算准确。"
            },
            {
              "type": "heading",
              "text": "Step 3 — 劳动监察大队（欠薪专用）"
            },
            {
              "type": "text",
              "text": "拨打 12333 咨询。仅限：拖欠工资、不签合同、不缴社保。免费，不需要律师。"
            },
            {
              "type": "heading",
              "text": "Step 4 — 提交仲裁申请"
            },
            {
              "type": "text",
              "text": "公司注册地的劳动人事争议仲裁委员会，提交仲裁申请书+证据副本。仲裁不收费，受理后 45 天内出结果。"
            },
            {
              "type": "heading",
              "text": "Step 5 — 法院起诉"
            },
            {
              "type": "text",
              "text": "收到仲裁裁决书后 15 天内向法院起诉。"
            },
            {
              "type": "tip",
              "text": "不要怕仲裁。仲裁不收费，程序简单。劳动仲裁不公开，不影响求职。时效是知道权益被侵害之日起 1 年内。经济困难可申请法律援助（12348）。"
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "icon": "👥",
      "title": "特殊人群专属避坑",
      "desc": "应届生、转行、远程办公、特定岗位",
      "topics": [
        "应届生校招",
        "转行骗局",
        "远程办公诈骗",
        "销售/客服/运营"
      ],
      "content": [
        {
          "title": "应届生校招/三方协议/档案户口",
          "items": [
            {
              "type": "heading",
              "text": "三方协议陷阱"
            },
            {
              "type": "text",
              "text": "三方协议不是劳动合同，签了三方不等于建立了劳动关系。公司单方面毁约 → 可以向学校就业指导中心投诉。签三方前问清楚违约金条款。"
            },
            {
              "type": "heading",
              "text": "档案户口"
            },
            {
              "type": "text",
              "text": "公司说“帮你保管档案”→ 实际上公司没有档案保管资质。正规操作：档案放到人才市场或人社局档案中心。户口承诺一定要写进协议，口头承诺不算数。"
            }
          ]
        },
        {
          "title": "转行求职/学徒岗骗局",
          "items": [
            {
              "type": "text",
              "text": "“零基础也能转行做产品经理/AI/数据分析”→“先培训再上岗”“培训费可以分期”→ 这是培训公司不是招聘公司。真正招人的公司不会要求你先交钱培训。零基础转行 → 从基础岗位开始（助理、实习生）。"
            },
            {
              "type": "warning",
              "text": "正规学徒项目有工资、签劳动合同、直接上手工作。骗局要交学费、签培训协议、前几个月“学习”没有工资。"
            }
          ]
        },
        {
          "title": "远程办公/居家兼职诈骗",
          "items": [
            {
              "type": "warning",
              "text": "让你先出钱的工作，100% 是骗局。“日结”“做任务”“刷单”“点赞赚钱”→ 刷单诈骗。“先交保证金/押金/材料费”→ 押金诈骗。“下载 APP 注册返现”→ 信息收集。"
            },
            {
              "type": "text",
              "text": "正规远程办公有正式劳动合同、明确的工作交付标准、固定薪资结构、公司有正常注册信息。"
            }
          ]
        },
        {
          "title": "销售/客服/运营岗高频压榨",
          "items": [
            {
              "type": "text",
              "text": "销售岗：底薪可能是当地最低工资，试用期没有底薪（违法），客户资源公司提供（实际要自己找）。"
            },
            {
              "type": "text",
              "text": "“客服”实际是电话销售/催收，7x24 小时倒班没有加班费，绩效考核扣钱。"
            },
            {
              "type": "text",
              "text": "“新媒体运营”= 一个人干所有活，“电商运营”= 007 待命，“社群运营”= 销售变体背指标。"
            },
            {
              "type": "tip",
              "text": "问清楚：无责底薪多少？提成怎么算？考核标准？加班制度？团队几个人？是否背销售指标？"
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "icon": "✅",
      "title": "全网真实避坑自查清单",
      "desc": "可交互自查表，打印可用",
      "topics": [
        "投递前自查",
        "面试自查",
        "签合同自查",
        "入职后自查"
      ],
      "checklists": {
        "投递前自查表": [
          "公司是否在企查查/天眼查能查到？（注册时间 ≥ 6 个月）",
          "公司参保人数是否 ≥ 3 人（不是“0 人”或“不公示”）",
          "公司是否有经营异常/法律诉讼/行政处罚？",
          "岗位 JD 是否详细具体（≥ 200 字）？",
          "薪资是否在市场价的合理范围内（不超过 50%）？",
          "是否有要求先交钱的文字？（培训费/押金/服装费/体检费）",
          "是否通过企业邮箱/企业微信号联系？",
          "简历中是否去掉了身份证号、具体家庭地址？",
          "是否关闭了“公开简历”选项？"
        ],
        "面试前后自查表": [
          "确认了面试公司的准确地址和注册地址一致？",
          "确认了面试官身份？",
          "搜索了公司名字 + “坑”/“骗”/“仲裁”关键词？",
          "面试官问了和岗位相关的问题？",
          "没有任何要求先交钱的提议？",
          "没有要求办培训贷/分期？",
          "说清楚了薪资结构（基本/绩效/补贴）？",
          "说清楚了工作时间（大小周/单休/双休）？",
          "说清楚了五险一金缴纳基数和比例？",
          "加班政策清楚（有加班费/调休）？",
          "口头 offer 收到了书面确认（企业邮箱发送）？",
          "Offer 上的薪资、岗位、入职时间和口头一致？"
        ],
        "签合同前自查表": [
          "合同主体 = 你面试的公司？",
          "合同类型 = 劳动合同（不是劳务合同/合作协议）？",
          "试用期时长符合法律规定？",
          "试用期工资 ≥ 转正工资 80%？",
          "基本工资不是按最低工资标准写的？",
          "工作地点具体明确（不是“全国/根据公司安排”）？",
          "没有不合法的违约金条款？",
          "竞业限制条款合理（范围具体、有补偿金约定）？",
          "工时制度明确（标准/综合/不定时）？",
          "合同没有空白项？",
          "签完自己拿了一份原件？"
        ],
        "入职后自查表": [
          "入职 30 天内公司是否缴纳了社保？（登录官网查）",
          "公司是否缴纳了公积金？（登录官网查）",
          "社保缴纳基数是否和实际工资一致？",
          "是否有加班费或调休制度？",
          "每月工资条清楚显示各项扣款？",
          "绩效评分标准和发放规则是否明确？",
          "如果面临辞退——公司是否有合法理由和书面通知？",
          "是否保存了以下证据：合同、工资条、考勤记录、工作沟通记录"
        ]
      }
    }
  ],
  "appendix": {
    "hotlines": [
      [
        "欠薪/不签合同/不缴社保",
        "劳动监察大队",
        "12333"
      ],
      [
        "劳动仲裁申请",
        "仲裁委员会",
        "12333"
      ],
      [
        "不缴/少缴公积金",
        "公积金管理中心",
        "12329"
      ],
      [
        "培训贷/诈骗",
        "公安机关",
        "110"
      ],
      [
        "就业歧视",
        "妇联/人社局",
        "12338"
      ],
      [
        "法律援助",
        "法律援助中心",
        "12348"
      ],
      [
        "社保查询",
        "社保局/支付宝",
        "12333"
      ],
      [
        "公司信息查询",
        "企业信用公示系统",
        "gsxt.gov.cn"
      ]
    ],
    "laws": [
      [
        "试用期规定",
        "《劳动合同法》第 19-21 条"
      ],
      [
        "试用期辞退",
        "《劳动合同法》第 39 条"
      ],
      [
        "加班费",
        "《劳动法》第 44 条"
      ],
      [
        "经济补偿（N）",
        "《劳动合同法》第 47 条"
      ],
      [
        "违法解除赔偿（2N）",
        "《劳动合同法》第 87 条"
      ],
      [
        "竞业限制",
        "《劳动合同法》第 23-24 条"
      ],
      [
        "劳务派遣规定",
        "《劳务派遣暂行规定》"
      ],
      [
        "就业歧视",
        "《就业促进法》第 62 条"
      ],
      [
        "女职工权益",
        "《妇女权益保障法》第 43-48 条"
      ],
      [
        "社保缴纳",
        "《社会保险法》第 58 条"
      ],
      [
        "公积金缴纳",
        "《住房公积金管理条例》第 15 条"
      ]
    ],
    "tools": [
      [
        "查公司",
        "企查查、天眼查、国家企业信用信息公示系统"
      ],
      [
        "查薪资",
        "OfferShow、脉脉、看准网"
      ],
      [
        "查面试经验",
        "牛客网、脉脉、看准网"
      ],
      [
        "查劳动法",
        "中国法律服务网（12348.gov.cn）"
      ],
      [
        "查社保",
        "当地人社局官网、支付宝“社保查询”"
      ],
      [
        "合同模板",
        "人社部官网劳动合同范本"
      ]
    ]
  }
};

// ── App State ──────────────────────────────────────
let currentView = "overview";
let currentPartId = null;
let searchTerm = "";

// ── DOM Refs ───────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const app = $("#app");

// ── Render Functions ───────────────────────────────
function renderOverview() {
  currentView = "overview";
  $$(".nav-link").forEach(el => el.classList.remove("active"));
  const overviewLink = $('.nav-link[data-part="overview"]');
  if (overviewLink) overviewLink.classList.add("active");

  let html = `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-badge">📋 AI 整合全网真实案例版 v1.0</div>
        <h1 class="hero-title">极简严明</h1>
        <p class="hero-subtitle">全网求职就业避坑终极指南 — 不鸡汤 · 全干货 · 全是实操要点</p>
        <div class="hero-tags">
          <span class="hero-tag">🎓 应届生</span>
          <span class="hero-tag">💼 职场新人</span>
          <span class="hero-tag">🔄 转行求职</span>
          <span class="hero-tag">📱 兼职/实习</span>
        </div>
        <div class="stats">
          <div class="stat-card"><span class="stat-number" id="stat-cases">0</span><span class="stat-label">真实案例</span></div>
          <div class="stat-card"><span class="stat-number" id="stat-laws">0</span><span class="stat-label">法律要点</span></div>
          <div class="stat-card"><span class="stat-number" id="stat-items">0</span><span class="stat-label">避坑条目</span></div>
          <div class="stat-card"><span class="stat-number" id="stat-check">0</span><span class="stat-label">自查项</span></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <div class="section-number">📑 指南概览</div>
        <h2 class="section-title">六大核心模块</h2>
        <p class="section-desc">覆盖求职全流程，从投递到离职维权</p>
      </div>

      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" id="searchInput" placeholder="搜索避坑内容..." oninput="handleSearch(this.value)" />
      </div>
      <div id="searchResults" class="search-results"></div>

      <div class="parts-grid" id="partsGrid">
        ${GUIDE_DATA.parts.map(p => `
          <div class="part-card" onclick="showPart(${p.id})">
            <div class="icon">${p.icon}</div>
            <h3>${escHtml(p.title)}</h3>
            <p>${escHtml(p.desc)}</p>
            <div class="topics">${p.topics.map(t => `<span class="topic-tag">${escHtml(t)}</span>`).join("")}</div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">⚡ N+1 赔偿计算器</h2>
        <p class="section-desc">快速计算被裁/被辞退应得的赔偿金</p>
      </div>
      <div class="calculator" id="calculator">
        <div class="calc-grid">
          <div class="calc-field">
            <label>月平均工资（元）</label>
            <input type="number" id="calcSalary" value="10000" min="0" />
          </div>
          <div class="calc-field">
            <label>在本公司工作年限（年）</label>
            <input type="number" id="calcYears" value="3" min="0" step="0.5" />
          </div>
          <div class="calc-field">
            <label>离职情形</label>
            <select id="calcType">
              <option value="N">协商一致解除 (N)</option>
              <option value="N+1" selected>不能胜任/医疗期满/客观变化 (N+1)</option>
              <option value="2N">违法解除 (2N)</option>
              <option value="0">主动辞职 (0)</option>
            </select>
          </div>
          <div class="calc-field">
            <label>公司是否提前 30 天通知？</label>
            <select id="calcNotice">
              <option value="yes">已提前通知</option>
              <option value="no" selected>未提前通知（需+1）</option>
            </select>
          </div>
        </div>
        <div class="calc-result" id="calcResult">
          <div class="label">应得赔偿</div>
          <div class="amount" id="calcAmount">¥40,000</div>
          <div class="label" id="calcDetail">N = 3, 赔偿 = N+1 = 4 个月</div>
        </div>
      </div>
    </section>

    <section class="section" id="appendixSection">
      <div class="section-header">
        <h2 class="section-title">📞 附录：维权渠道 & 法律速查</h2>
      </div>
      <div class="content-block">
        <h3>维权渠道速查</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>事项</th><th>机构</th><th>电话</th></tr></thead>
            <tbody>${GUIDE_DATA.appendix.hotlines.map(r => `<tr><td>${escHtml(r[0])}</td><td>${escHtml(r[1])}</td><td><strong>${escHtml(r[2])}</strong></td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
      <div class="content-block">
        <h3>法律条文速查</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>内容</th><th>法律依据</th></tr></thead>
            <tbody>${GUIDE_DATA.appendix.laws.map(r => `<tr><td>${escHtml(r[0])}</td><td>${escHtml(r[1])}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
      <div class="content-block">
        <h3>推荐工具/平台</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>用途</th><th>工具/平台</th></tr></thead>
            <tbody>${GUIDE_DATA.appendix.tools.map(r => `<tr><td>${escHtml(r[0])}</td><td>${escHtml(r[1])}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  app.innerHTML = html;
  animateStats();
  bindCalculator();
  updateCalculator();
}

function showPart(partId) {
  currentView = "part";
  currentPartId = partId;
  const part = GUIDE_DATA.parts.find(p => p.id === partId);
  if (!part) return;

  $$(".nav-link").forEach(el => {
    el.classList.toggle("active", parseInt(el.dataset.part) === partId);
  });

  const cn = ["零","一","二","三","四","五","六"];

  let html = `
    <section class="section">
      <button class="back-btn" onclick="renderOverview()">← 返回概览</button>
      <div class="section-header">
        <div class="section-number">${part.icon} 第${cn[partId]}部分</div>
        <h2 class="section-title">${escHtml(part.title)}</h2>
        <p class="section-desc">${escHtml(part.desc)}</p>
      </div>
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" id="searchInput" placeholder="搜索当前章节..." oninput="handleSearch(this.value)" />
      </div>
      <div id="searchResults" class="search-results"></div>
      <div class="app-layout">
        <aside class="sidebar-toc">
          <ul>
            ${part.content.map((s, i) => `<li><a href="#" onclick="scrollToSection('section-${i}');return false">${escHtml(s.title)}</a></li>`).join("")}
          </ul>
        </aside>
        <div class="content-area" style="display:block">
          ${renderContentBlocks(part.content)}
        </div>
      </div>
    </section>
  `;

  app.innerHTML = html;

  // Render checklists for part 6
  if (partId === 6) {
    const clSection = document.createElement("section");
    clSection.className = "section";
    clSection.innerHTML = '<div class="section-header"><h2 class="section-title">✅ 交互式自查清单</h2><p class="section-desc">勾选即保存进度，刷新页面不会丢失</p></div><div id="checklistContainer"></div>';
    app.appendChild(clSection);
    renderChecklists();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderContentBlocks(blocks) {
  return blocks.map((block, idx) => {
    const items = block.items.map(item => renderContentItem(item)).join("");
    return '<div id="section-' + idx + '" class="content-block"><h3>' + escHtml(block.title) + '</h3>' + items + '</div>';
  }).join("");
}

function renderContentItem(item) {
  switch (item.type) {
    case "heading":
      return '<h4>' + escHtml(item.text) + '</h4>';
    case "subheading":
      return '<p style="font-weight:600;margin-top:12px;color:var(--secondary)">' + escHtml(item.text) + '</p>';
    case "text":
      return '<p>' + escHtml(item.text) + '</p>';
    case "warning":
      return '<div class="warning-box"><span class="label">⚠ 核心警示</span><p>' + escHtml(item.text) + '</p></div>';
    case "tip":
      return '<div class="tip-box"><span class="label">► 实操要点</span><p>' + escHtml(item.text) + '</p></div>';
    case "case":
      return '<div class="case-box"><span class="label">📋 真实案例</span><p>' + escHtml(item.text) + '</p></div>';
    case "table":
      return renderTable(item);
    default:
      return "";
  }
}

function renderTable(t) {
  const h = t.headers.map(h => '<th>' + escHtml(h) + '</th>').join("");
  const r = t.rows.map(r => '<tr>' + r.map(c => '<td>' + escHtml(c) + '</td>').join("") + '</tr>').join("");
  return '<div class="table-wrap"><table class="data-table"><thead><tr>' + h + '</tr></thead><tbody>' + r + '</tbody></table></div>';
}

// ── Checklists ────────────────────────────────────
function renderChecklists() {
  const container = document.getElementById("checklistContainer");
  if (!container) return;

  const part6 = GUIDE_DATA.parts.find(p => p.id === 6);
  if (!part6 || !part6.checklists) { container.innerHTML = ''; return; }

  let html = "";
  for (const [name, items] of Object.entries(part6.checklists)) {
    const saved = loadCLState(name);
    const checkedCount = saved.filter(v => v).length;
    const total = items.length;
    const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

    html += '<div class="checklist-section">';
    html += '<div class="checklist-header" onclick="toggleCL(this)">';
    html += '<h4>📋 ' + escHtml(name) + '</h4>';
    html += '<div class="checklist-progress">';
    html += '<span>' + checkedCount + '/' + total + '</span>';
    html += '<div class="progress-bar"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>';
    html += '</div></div>';
    html += '<div class="checklist-items open" data-cl="' + escHtml(name) + '">';

    items.forEach((item, idx) => {
      html += '<div class="checklist-item' + (saved[idx] ? ' checked' : '') + '" onclick="toggleCI(this,\'' + escHtml(name) + '\',' + idx + ')">';
      html += '<input type="checkbox" ' + (saved[idx] ? 'checked' : '') + ' />';
      html += '<label>' + escHtml(item) + '</label></div>';
    });

    html += '<div class="checklist-actions">';
    html += '<button onclick="resetCL(\'' + escHtml(name) + '\')">重置</button>';
    html += '<button onclick="window.print()">🖨️ 打印本页</button>';
    html += '</div></div></div>';
  }
  container.innerHTML = html;
}

function toggleCL(header) {
  header.nextElementSibling.classList.toggle("open");
}

function toggleCI(el, name, idx) {
  const cb = el.querySelector("input[type=checkbox]");
  cb.checked = !cb.checked;
  el.classList.toggle("checked", cb.checked);
  saveCLState(name, idx, cb.checked);
  updateCLProgress(el.closest(".checklist-section"));
}

function updateCLProgress(section) {
  if (!section) return;
  const items = section.querySelectorAll(".checklist-item");
  const checked = section.querySelectorAll(".checklist-item.checked").length;
  const total = items.length;
  const header = section.querySelector(".checklist-header .checklist-progress");
  if (header) {
    header.innerHTML = '<span>' + checked + '/' + total + '</span>' +
      '<div class="progress-bar"><div class="progress-bar-fill" style="width:' + Math.round((checked/total)*100) + '%"></div></div>';
  }
}

function resetCL(name) {
  if (!confirm('确定重置"' + name + '"的所有进度？')) return;
  localStorage.removeItem('cl_' + name);
  const section = document.querySelector('[data-cl="' + name + '"]');
  if (section) {
    section.querySelectorAll(".checklist-item").forEach(el => {
      el.classList.remove("checked");
      el.querySelector("input[type=checkbox]").checked = false;
    });
    updateCLProgress(section.closest(".checklist-section"));
  }
}

function loadCLState(name) {
  try { return JSON.parse(localStorage.getItem('cl_' + name)) || []; }
  catch { return []; }
}

function saveCLState(name, idx, value) {
  let data = loadCLState(name);
  data[idx] = value;
  localStorage.setItem('cl_' + name, JSON.stringify(data));
}

// ── Calculator ─────────────────────────────────────
function updateCalculator() {
  const salary = parseFloat(document.getElementById("calcSalary").value) || 0;
  const years = parseFloat(document.getElementById("calcYears").value) || 0;
  const type = document.getElementById("calcType").value;
  const hasNotice = document.getElementById("calcNotice").value === "yes";

  let N = Math.floor(years);
  const rem = years - N;
  if (rem >= 0.5) N += 1;
  else if (rem > 0 && rem < 0.5) N += 0.5;
  if (N < 0.5 && years > 0) N = 0.5;
  if (years === 0) N = 0;

  let mult;
  if (type === "N") mult = N;
  else if (type === "N+1") mult = N + (hasNotice ? 0 : 1);
  else if (type === "2N") mult = 2 * N;
  else mult = 0;

  const amount = salary * mult;
  document.getElementById("calcAmount").textContent = "¥" + amount.toLocaleString("zh-CN");
  let det = "N = " + N + ", ";
  if (type === "0") det = "主动辞职无赔偿";
  else if (type === "N") det += "赔偿 = N = " + mult + " 个月";
  else if (type === "N+1") det += "赔偿 = N" + (hasNotice ? "" : "+1") + " = " + mult + " 个月";
  else det += "赔偿 = 2N = " + mult + " 个月";
  document.getElementById("calcDetail").textContent = det;
}

function bindCalculator() {
  ["calcSalary","calcYears","calcType","calcNotice"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.removeEventListener("input", updateCalculator);
      el.removeEventListener("change", updateCalculator);
      el.addEventListener("input", updateCalculator);
      el.addEventListener("change", updateCalculator);
    }
  });
}

// ── Search ─────────────────────────────────────────
function handleSearch(term) {
  searchTerm = term.trim().toLowerCase();
  const resultsEl = document.getElementById("searchResults");
  if (!resultsEl) return;

  if (!searchTerm || searchTerm.length < 1) {
    resultsEl.classList.remove("show");
    resultsEl.innerHTML = "";
    return;
  }

  const results = [];
  GUIDE_DATA.parts.forEach(part => {
    (part.content || []).forEach(block => {
      (block.items || []).forEach(item => {
        if (item.text && item.text.toLowerCase().includes(searchTerm)) {
          results.push({ partId: part.id, partTitle: part.title, blockTitle: block.title, text: item.text.substring(0, 150) });
        }
      });
    });
    if (part.checklists) {
      for (const [name, items] of Object.entries(part.checklists)) {
        items.forEach(item => {
          if (item.toLowerCase().includes(searchTerm)) {
            results.push({ partId: part.id, partTitle: part.title, blockTitle: '📋 ' + name, text: item });
          }
        });
      }
    }
  });

  if (results.length === 0) {
    resultsEl.innerHTML = '<div class="search-result-item"><div class="title">未找到匹配结果</div></div>';
    resultsEl.classList.add("show");
    return;
  }

  const seen = new Set();
  const unique = [];
  results.forEach(r => {
    const key = r.text.substring(0, 50);
    if (!seen.has(key)) { seen.add(key); unique.push(r); }
  });

  resultsEl.innerHTML = unique.slice(0, 10).map(r => {
    const re = new RegExp("(" + searchTerm.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&") + ")", "gi");
    const title = escHtml(r.partTitle).replace(re, '<span class="search-highlight">$1</span>');
    const block = escHtml(r.blockTitle).replace(re, '<span class="search-highlight">$1</span>');
    const text = escHtml(r.text.substring(0, 120)).replace(re, '<span class="search-highlight">$1</span>');
    return '<div class="search-result-item" onclick="showPart(' + r.partId + ')">' +
      '<div class="title">' + title + ' › ' + block + '</div>' +
      '<div class="excerpt">' + text + '…</div></div>';
  }).join("");
  resultsEl.classList.add("show");
}

// ── Animations ─────────────────────────────────────
function animateStats() {
  const targets = [
    ["stat-cases", 128, "+"],
    ["stat-laws", 36, "+"],
    ["stat-items", 86, "+"],
    ["stat-check", 40, " 项"],
  ];
  targets.forEach(([id, target, suffix]) => {
    const el = document.getElementById(id);
    if (!el) return;
    let cur = 0;
    const step = Math.ceil(target / 30);
    const iv = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(iv); }
      el.textContent = cur + suffix;
    }, 40);
  });
}

// ── Utilities ──────────────────────────────────────
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  const btn = document.querySelector(".theme-toggle");
  if (btn) btn.textContent = next === "dark" ? "☀️" : "🌙";
}

function toggleMobileMenu() {
  document.querySelector(".header-nav").classList.toggle("open");
}

function escHtml(s) {
  const d = document.createElement("div");
  d.textContent = s || "";
  return d.innerHTML;
}

// ── Init ───────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.querySelector(".theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  renderOverview();
});
