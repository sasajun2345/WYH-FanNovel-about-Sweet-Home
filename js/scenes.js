/**
 * 场景数据配置
 * 基于《无用话》故事文本 - 完整版
 */

const PoetryScenes = {
    currentScene: 1,
    totalScenes: 4,
    
    scenes: {
        1: {
            id: 1,
            title: '封控日常',
            theme: 'light',
            background: '#ffffff',
            textColor: '#1a1a1a',
            content: [
                {
                    id: 'opening',
                    text: '2020年4月 成都\n\n消毒水的味道真的不好闻，成都四月份还是阴冷的状态，早上六点钟所有的学生就已经排长队挨个进行核酸检测，很多学生都只是在睡衣外面披个外套就出来了。',
                    emotion: '压抑',
                    hotspots: [
                        { x: 20, y: 30, size: 'small' },
                        { x: 75, y: 45, size: 'medium' },
                        { x: 30, y: 70, size: 'large' }
                    ]
                },
                {
                    id: 'complaint',
                    text: '"真是操了，怎么上了大学还能遇到这样的事？"\n\n队伍里永远都会传出这些抱怨的声音，赵颖也不例外。',
                    emotion: '抱怨',
                    hotspots: [
                        { x: 50, y: 50, size: 'medium' }
                    ]
                },
                {
                    id: 'routine',
                    text: '"张开嘴，啊------------"\n\n日复一日的流程，然后再上楼更衣准备迎接一天的课。',
                    emotion: '麻木',
                    hotspots: [
                        { x: 40, y: 40, size: 'small' },
                        { x: 60, y: 60, size: 'small' }
                    ]
                },
                {
                    id: 'background',
                    text: '赵颖那年高考分数很理想，正如贺亚红所愿，考上了一所211，虽然离家不远，但总归还是离开了家庭。\n\n她没有管家里要一分钱，或者说家里根本没有主动给她钱。赵颖在收到录取通知书后自己收拾行李就踏上了来成都的路，打打零工赚学费。但还好211的学费比那些民办双非便宜得多，足够努力的话还能赚些奖学金。',
                    emotion: '坚韧',
                    hotspots: [
                        { x: 25, y: 35, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 75, y: 65, size: 'small' }
                    ]
                },
                {
                    id: 'promise',
                    text: '赵颖当时就是和王艺菡这样承诺的，自己肯定努力学习攒点钱去美国找她。\n\n而一切都被突如其来的病毒打碎了。',
                    emotion: '遗憾',
                    hotspots: [
                        { x: 50, y: 50, size: 'large' }
                    ]
                }
            ],
            particles: {
                type: 'down',
                count: 60,
                speed: 0.5,
                color: 'rgba(160, 160, 160, 0.3)'
            }
        },
        2: {
            id: 2,
            title: '跨国牵挂',
            theme: 'mixed',
            background: 'linear-gradient(90deg, #0a0a0a 0%, #1a1a1a 30%, #333333 50%, #1a1a1a 70%, #0a0a0a 100%)',
            content: [
                {
                    id: 'video-call',
                    text: '赵颖："老王，你那边咋样？"\n\n赵颖能看到的只有一张戴着口罩的脸。\n\n赵颖："我听说死了不少人了，你一定要照顾好自己。"\n\n王艺菡："这帮洋人都不戴口罩的，说自己抵抗力强大，要不就是说等那些老人死了就好了。"',
                    emotion: '牵挂',
                    displayMode: 'wechat',
                    chatTitle: '王艺菡',
                    dialog: [
                        { speaker: 'zhao', text: '老王，你那边咋样？' },
                        { narrator: true, text: '赵颖能看到的只有一张戴着口罩的脸。' },
                        { speaker: 'zhao', text: '我听说死了不少人了，你一定要照顾好自己。' },
                        { speaker: 'wang', text: '这帮洋人都不戴口罩的，说自己抵抗力强大，要不就是说等那些老人死了就好了。' }
                    ],
                    hotspots: [
                        { x: 25, y: 50, size: 'medium' },
                        { x: 70, y: 40, size: 'medium' }
                    ]
                },
                {
                    id: 'wang-curse',
                    text: '王艺菡不是第一次这样咒骂了，她也不知道听从父母的话来美国对不对，她只知道目前严峻的形式更不可能支撑彼此的见面。',
                    emotion: '无奈',
                    hotspots: [
                        { x: 30, y: 35, size: 'small' },
                        { x: 50, y: 55, size: 'medium' },
                        { x: 70, y: 70, size: 'small' }
                    ]
                },
                {
                    id: 'social-circle',
                    text: '赵颖回顾着自己不大的社交圈：徐敏敏已经逃离了病毒最先肆虐的南方土地，回到了黑龙江；喜子和自己的新男朋友也只能异地恋；至于陆婷.....她的朋友圈仅三天可见，但听一些之前的高中同学说她考上了一所武汉的大学。当然，武汉的情况全国人民已经明白，但赵颖也没什么精力关心这位熟悉又不熟悉的人。',
                    emotion: '孤独',
                    hotspots: [
                        { x: 20, y: 30, size: 'small' },
                        { x: 40, y: 45, size: 'medium' },
                        { x: 60, y: 55, size: 'medium' },
                        { x: 80, y: 70, size: 'small' }
                    ]
                },
                {
                    id: 'online-class',
                    text: '浑浑噩噩的一天就这样过去，有些课甚至老师都因为隔离原因无法线下授课，只能所有学生们坐在班级里盯着讲台前的平板，经过信号的人声似乎更能让人入睡，三分之一的学生已经趴在桌上睡着了，老师也不能拿他们怎么样继续进行着自己的教学目标......赵颖虽然不能理解这种形式主义但还是飞快地记着笔记。',
                    emotion: '虚无',
                    displayMode: 'online-class',
                    hotspots: [
                        { x: 35, y: 40, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 65, y: 60, size: 'small' }
                    ]
                },
                {
                    id: 'campus-life',
                    text: '赵颖看着这些形形色色的人，开学报道那些最爱打扮的女生们现在也无暇顾及自己的容貌，戴着口罩穿梭在校园里。也有一些人为了强身健体在操场跑步。\n\n而一阵嘈杂的声音将她的目光吸引------------',
                    emotion: '观察',
                    displayMode: 'pixel',
                    hotspots: [
                        { x: 40, y: 40, size: 'medium' },
                        { x: 60, y: 60, size: 'medium' }
                    ]
                },
                {
                    id: 'red-code',
                    text: '"你是红码不能进，你前两天去哪了？"\n\n"我前两天回老家看父母了，他们病重......"\n\n"你知不知道现在是什么时候？！不让进啊！你自己想办法去别的地方住吧！别影响其他同学！"\n\n争吵逐渐转化为冲突，那个同学近乎嘶吼着喊让我进去我没有病，但门口那两个穿着防护服的卫生员还是把他像犯人一样按在地上。\n\n原本看热闹的人群也被几名保安威胁着四散走开，大家疯狂议论着他是谁、封控管理会不会更严、他会不会被退学......',
                    emotion: '紧张',
                    displayMode: 'pixel',
                    displayBg: 'assets/yiqing-bg.png',
                    specialEffect: 'shake',
                    hotspots: [
                        { x: 20, y: 30, size: 'small' },
                        { x: 40, y: 45, size: 'medium' },
                        { x: 60, y: 55, size: 'medium' },
                        { x: 80, y: 70, size: 'small' }
                    ]
                },
                {
                    id: 'punishment',
                    text: '然后就等来了学校公众号的通报。\n\n------------大过处分，学生们任何理由都不能离开学校。\n\n赵颖抬抬头看着窗外有说有笑开着车下班的老师。\n\n"操，凭啥他们可以？"\n\n随手一刷新闻都是武汉与美国的疫情通报，看上去感染人数日发增多。\n\n这已经是实施封控的第二月，也是通报后加强管理的第三天。',
                    emotion: '愤怒',
                    hotspots: [
                        { x: 30, y: 35, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 70, y: 65, size: 'small' }
                    ]
                },
                {
                    id: 'reflection',
                    text: '赵颖想想前两年被买来的豆花，现在的生活好像还不如宠物市场里的一条狗。\n\n这就是美好的大学生活吗？没有说走就走的旅行；没有丰富的业余生活；没有三五成群的好友，只有一张张本就不认识的脸还被口罩无情遮挡。\n\n只有那个三个人的小群。',
                    emotion: '失望',
                    hotspots: [
                        { x: 35, y: 40, size: 'medium' },
                        { x: 65, y: 60, size: 'medium' }
                    ]
                },
                {
                    id: 'group-chat',
                    text: '幸运的是，周喜和王艺菡还会在群聊里时刻报平安，分享自己的无趣生活。\n\n王艺菡："老赵你可别偷跑出去玩啊。"喜子那边情况看上去还算不错，还能跟大家有说有笑。\n\n而王艺菡那边，据她所说，成群结队的人上街游行呼吁大家不要戴口罩，还给人们『自由意志』。一边骂着这群疯子的同时还不忘依旧关心着赵颖，毕竟现在只有她像一只实验品一样被封闭。\n\n王艺菡："老赵------我想死你了，要不你现在就过来吧？我让我妈给你买机票。"\n\n赵颖："得了吧，你还是留着给我买皮肤吧。"\n\n王艺菡："那还不是随手的事？叫点好听的。"\n\n赵颖："没有让你真买的意思。"',
                    emotion: '温暖',
                    displayMode: 'wechat',
                    chatTitle: '赵周王（3）',
                    dialog: [
                        { narrator: true, text: '幸运的是，周喜和王艺菡还会在群聊里时刻报平安，分享自己的无趣生活。' },
                        { speaker: 'wang', text: '老赵你可别偷跑出去玩啊。' },
                        { narrator: true, text: '喜子那边情况看上去还算不错，还能跟大家有说有笑。' },
                        { narrator: true, text: '而王艺菡那边，据她所说，成群结队的人上街游行呼吁大家不要戴口罩，还给人们『自由意志』。一边骂着这群疯子的同时还不忘依旧关心着赵颖，毕竟现在只有她像一只实验品一样被封闭。' },
                        { speaker: 'wang', text: '老赵------我想死你了，要不你现在就过来吧？我让我妈给你买机票。' },
                        { speaker: 'zhao', text: '得了吧，你还是留着给我买皮肤吧。' },
                        { speaker: 'wang', text: '那还不是随手的事？叫点好听的。' },
                        { speaker: 'zhao', text: '没有让你真买的意思。' }
                    ],
                    hotspots: [
                        { x: 25, y: 30, size: 'small' },
                        { x: 45, y: 45, size: 'medium' },
                        { x: 55, y: 55, size: 'medium' },
                        { x: 75, y: 70, size: 'small' }
                    ]
                },
                {
                    id: 'impossible',
                    text: '赵颖虽然不抱任何希望但还是打开购票软件看看现在的价格，结果是显然的：涨价。而且是非常大幅度的涨价，现在的局势飞到美国几乎是不可能的，而且她并不是留学生。',
                    emotion: '无奈',
                    hotspots: [
                        { x: 40, y: 40, size: 'medium' },
                        { x: 60, y: 60, size: 'medium' }
                    ]
                }
            ],
            particles: {
                type: 'mixed',
                count: 80,
                leftSpeed: -0.3,
                rightSpeed: 0.5,
                leftColor: 'rgba(140, 140, 140, 0.3)',
                rightColor: 'rgba(180, 180, 180, 0.35)'
            }
        },
        3: {
            id: 3,
            title: '失联焦虑',
            theme: 'anxiety',
            background: 'linear-gradient(180deg, #050505 0%, #0a0a0a 100%)',
            content: [
                {
                    id: 'disappear',
                    text: '然后就是毫无征兆的失联。\n没有吵架，没有冲突。',
                    emotion: '震惊',
                    displayMode: 'pixel',
                    hotspots: [
                        { x: 50, y: 50, size: 'medium' }
                    ]
                },
                {
                    id: 'notice',
                    text: '赵颖最先察觉到了异常，今天三人群聊只有周喜正常报备着自己的健康情况。\n\n往常，王艺菡再忙也会在群聊或者和赵颖的聊天框单独发一条报平安的消息。\n\n她打开时钟软件查看洛杉矶的时间，已经中午了王艺菡不可能还没醒。',
                    emotion: '不安',
                    hotspots: [
                        { x: 30, y: 35, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 70, y: 65, size: 'small' }
                    ]
                },
                {
                    id: 'silence',
                    text: '赵颖："你醒了吗？"\n赵颖："怎么不说话"\n\n"对方未接听"\n"对方未接听"\n"对方未接听"\n"对方未接听"',
                    emotion: '恐惧',
                    displayMode: 'missed-calls',
                    dialog: [
                        { speaker: 'zhao', text: '你醒了吗？' },
                        { speaker: 'zhao', text: '怎么不说话' },
                        { system: true, text: '对方未接听' },
                        { system: true, text: '对方未接听' },
                        { system: true, text: '对方未接听' },
                        { system: true, text: '对方未接听' }
                    ],
                    hotspots: [
                        { x: 35, y: 30, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 65, y: 70, size: 'medium' }
                    ],
                    specialEffect: 'shake'
                },
                {
                    id: 'worsening',
                    text: '最初的几个小时只是零星的几通未接来电，直到十二小时之后焦虑萦绕在赵颖心头，二十四小时后，她已经彻底被恐惧攫住。\n\n所有的消息石沉大海，视频、语音请求全部无人接听。\n\n她查看当地新闻，得到的只有更多的病例数以及密密麻麻不好的消息。',
                    emotion: '绝望',
                    hotspots: [
                        { x: 25, y: 35, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 75, y: 65, size: 'small' }
                    ]
                },
                {
                    id: 'terrible-thoughts',
                    text: '无数可怕的念头缠着赵颖：她病倒了吗？她的家人呢？叔叔阿姨不可能不管她......别的意外？游行枪击？\n\n她疯狂地在国内所有的社交媒体翻寻着王艺菡的蛛丝马迹；她想联系王艺菡在当地的朋友但是她意识到根本没有这些人的联系方式；异国遥远的距离和无能为力的感觉第一次呈现在她面前。',
                    emotion: '恐慌',
                    hotspots: [
                        { x: 30, y: 40, size: 'medium' },
                        { x: 70, y: 60, size: 'medium' }
                    ]
                },
                {
                    id: 'powerless',
                    text: '以前，遇到被区别对待她可以和赵杰痛痛快快地吵一架。被堵在小巷里她可以倾泻所有力量将拳头挥向钟雅静。\n\n而这次，她什么也做不到。\n\n她没有办法保护最重要的人。\n\n想成为恋人的那个人。',
                    emotion: '无力',
                    hotspots: [
                        { x: 35, y: 35, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 65, y: 65, size: 'small' }
                    ],
                    specialEffect: 'heartbeat'
                },
                {
                    id: 'night',
                    text: '今天成都的夜静得可怕，宿舍里只能听到舍友平稳的呼吸声。而赵颖死盯着手机屏幕不想错过哪怕任何一次"对方正在输入"的状态变化。\n\n这场突如其来的浩劫不仅是一场疾病，它更是一种放大镜。将赵颖和王艺菡的距离、不确定性无限扩大。',
                    emotion: '煎熬',
                    hotspots: [
                        { x: 40, y: 40, size: 'medium' },
                        { x: 60, y: 60, size: 'medium' }
                    ]
                },
                {
                    id: 'third-day',
                    text: '已经是王艺菡失联的第三天，赵颖已经完全抛弃要上课的事情，继续像个机器一样不断刷新当地局势的新闻以及有没有冲突的行为。',
                    emotion: '执着',
                    hotspots: [
                        { x: 50, y: 50, size: 'large' }
                    ]
                }
            ],
            particles: {
                type: 'slow',
                count: 30,
                speed: 0.1,
                color: 'rgba(80, 80, 80, 0.25)'
            }
        },
        4: {
            id: 4,
            title: '重逢告白',
            theme: 'warm',
            background: 'linear-gradient(180deg, #0f172a 0%, #1e3a5f 30%, #3b82f6 60%, #93c5fd 80%, #dbeafe 100%)',
            content: [
                {
                    id: 'vibration',
                    text: '然后是一阵振动，那个心心念念的人终于打回了视频消息。',
                    emotion: '惊喜',
                    displayMode: 'phone-vibrate',
                    hotspots: [
                        { x: 50, y: 50, size: 'large' }
                    ]
                },
                {
                    id: 'reunion',
                    text: '赵颖："王艺菡！你他妈去哪了？！"\n\n赵颖绝对不是生气的口吻，她的眼泪已经不受控制，心中只有担心和委屈。\n\n而屏幕的对面是一张刚刚恢复元气的脸。\n\n王艺菡："老赵！咳咳......我没事！前两天发烧了，但现在啥事都没有了！你看我现在多好！"\n\n赵颖："滚啊！你看你都瘦了！而且脸还煞白......"',
                    emotion: '爆发',
                    displayMode: 'wechat',
                    chatTitle: '王艺菡',
                    dialog: [
                        { speaker: 'zhao', text: '王艺菡！你他妈去哪了？！' },
                        { narrator: true, text: '赵颖绝对不是生气的口吻，她的眼泪已经不受控制，心中只有担心和委屈。' },
                        { narrator: true, text: '而屏幕的对面是一张刚刚恢复元气的脸。' },
                        { speaker: 'wang', text: '老赵！咳咳......我没事！前两天发烧了，但现在啥事都没有了！你看我现在多好！' },
                        { speaker: 'zhao', text: '滚啊！你看你都瘦了！而且脸还煞白......' }
                    ],
                    hotspots: [
                        { x: 25, y: 30, size: 'small' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 75, y: 70, size: 'small' }
                    ]
                },
                {
                    id: 'concern',
                    text: '赵颖意识到不能再用责怪的语言了，随即就是一连串的妈妈式问候。\n\n赵颖："你吃药了吗？还有味觉吗？明明都戴口罩了怎么还是会......"\n\n王艺菡："好了好了......我慢慢说！咳咳......"\n\n了解到对方确实已经逐渐恢复后，赵颖这才短暂地安心。\n\n赵颖："那这两天怎么完全不回消息？"',
                    emotion: '关心',
                    displayMode: 'wechat',
                    chatTitle: '王艺菡',
                    dialog: [
                        { narrator: true, text: '赵颖意识到不能再用责怪的语言了，随即就是一连串的妈妈式问候。' },
                        { speaker: 'zhao', text: '你吃药了吗？还有味觉吗？明明都戴口罩了怎么还是会......' },
                        { speaker: 'wang', text: '好了好了......我慢慢说！咳咳......' },
                        { narrator: true, text: '了解到对方确实已经逐渐恢复后，赵颖这才短暂地安心。' },
                        { speaker: 'zhao', text: '那这两天怎么完全不回消息？' }
                    ],
                    hotspots: [
                        { x: 35, y: 40, size: 'medium' },
                        { x: 65, y: 60, size: 'medium' }
                    ]
                },
                {
                    id: 'explanation',
                    text: '王艺菡："老赵，你知道吗。其实在初高中的时候一直都是我向你索取，但我现在已经19岁了，我不能再像初高中青春期那样无限制对你耍泼打滚了。我知道你也是人，你是我最重要最重要最重要的人，所以遇到这种事情，如果我告诉你你会更疯掉，我想独自承担一次，就这一次！以后什么事情我都告诉你好不好呀老赵~~"',
                    emotion: '成长',
                    displayMode: 'wechat',
                    chatTitle: '王艺菡',
                    dialog: [
                        { speaker: 'wang', text: '老赵，你知道吗。其实在初高中的时候一直都是我向你索取，但我现在已经19岁了，我不能再像初高中青春期那样无限制对你耍泼打滚了。我知道你也是人，你是我最重要最重要最重要的人，所以遇到这种事情，如果我告诉你你会更疯掉，我想独自承担一次，就这一次！以后什么事情我都告诉你好不好呀老赵~~' }
                    ],
                    hotspots: [
                        { x: 20, y: 25, size: 'small' },
                        { x: 40, y: 40, size: 'medium' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 60, y: 60, size: 'medium' },
                        { x: 80, y: 75, size: 'small' }
                    ]
                },
                {
                    id: 'tears',
                    text: '赵颖此刻已经说不出任何气话了。\n\n任凭眼泪就这么流淌。',
                    emotion: '感动',
                    hotspots: [
                        { x: 40, y: 40, size: 'medium' },
                        { x: 60, y: 60, size: 'medium' }
                    ]
                },
                {
                    id: 'confession',
                    text: '赵颖："我恨你......我喜欢你。"\n\n王艺菡："这是在说什么呢？"\n\n赵颖："没有啊，我在玩数叶子游戏。我恨你、我喜欢你、我恨你、我喜欢你......"\n\n王艺菡："不许停哦。"\n\n赵颖："我喜欢你。"\n\n王艺菡："嗯？"',
                    emotion: '告白',
                    displayMode: 'wechat',
                    chatTitle: '王艺菡',
                    dialog: [
                        { speaker: 'zhao', text: '我恨你......我喜欢你。' },
                        { speaker: 'wang', text: '这是在说什么呢？' },
                        { speaker: 'zhao', text: '没有啊，我在玩数叶子游戏。我恨你、我喜欢你、我恨你、我喜欢你......' },
                        { speaker: 'wang', text: '不许停哦。' },
                        { speaker: 'zhao', text: '我喜欢你。' },
                        { speaker: 'wang', text: '嗯？' }
                    ],
                    hotspots: [
                        { x: 25, y: 30, size: 'small' },
                        { x: 40, y: 40, size: 'medium' },
                        { x: 50, y: 50, size: 'large' },
                        { x: 60, y: 60, size: 'medium' },
                        { x: 75, y: 70, size: 'small' }
                    ],
                    specialEffect: 'leaves'
                }
            ],
            particles: {
                type: 'up',
                count: 70,
                speed: 1,
                color: 'rgba(147, 197, 253, 0.5)'
            }
        }
    },
    
    getScene(sceneId) {
        return this.scenes[sceneId] || this.scenes[1];
    },
    
    getCurrentScene() {
        return this.scenes[this.currentScene];
    },
    
    setScene(sceneId) {
        if (sceneId >= 1 && sceneId <= this.totalScenes) {
            this.currentScene = sceneId;
            return this.scenes[sceneId];
        }
        return null;
    }
};

window.PoetryScenes = PoetryScenes;
