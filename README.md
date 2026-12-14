# 棋牌好友局 · 演示
好友组局的棋牌前端演示：斗地主、麻将、大老二、十三支。

## 地址
| 内容 | 地址 |
| --- | --- |
| 演示（手机上效果最好） | https://luka-dm2.github.io/QIPAI/ |
| H5 演示（手机浏览器满屏，无模拟状态栏） | https://luka-dm2.github.io/QIPAI/h5.html |
| 动效试播 | https://luka-dm2.github.io/QIPAI/motion/ |
| 拆分版演示 | https://luka-dm2.github.io/QIPAI/src/ |
| 拆分版动效试播 | https://luka-dm2.github.io/QIPAI/src/motion/ |
| 仓库 | https://github.com/Luka-dm2/QIPAI |
| 打包下载（zip） | https://github.com/Luka-dm2/QIPAI/archive/refs/heads/main.zip |


## 演示说明
- 对手由电脑扮演，没有真人联机；充值为模拟入账。
- 钻石、战绩、资料保存在浏览器本地，进行中的牌局刷新后不保留。
- 屏幕右侧的「演示」标签里有特殊房号和各个异常状态的触发入口，只为演示服务。

## 资源与代码
演示页是单文件：图片、字体、样式和脚本都内嵌在 `index.html` 里。下面这些目录把内嵌的内容拆出来单独存放，内容和演示页一致。

| 路径 | 内容 |
| --- | --- |
| `index.html`、`motion/index.html` | 线上演示和动效试播（单文件，内嵌全部资源） |
| `h5.html` | H5 演示：由 `index.html` 生成，去掉模拟的状态栏、小程序胶囊和底部横条，宽度铺满屏幕，纵向间距随屏幕高度伸缩；屏幕特别矮时整体略缩小 |
| `assets/images/` | 25 张图片：扑克 `pk`、`pks`，麻将 `mjh`、`mjr`，头像 `ava`，牌桌背景 `bg`，图标 `icons`，首页插画 `home_*`、`hm_*`，特效 `fx_*` 等（多数是雪碧图） |
| `assets/fonts/` | Inter 字体子集，400、500、600、700 四个字重 |
| `audio/male/`、`audio/female/` | 斗地主报牌语音，男女各 71 句：报牌 56 句，叫分「一分」至「五分」`vo_ddz_bid_1~5`（现行规则最高 3 分，4、5 分预留）、不叫 `vo_ddz_bid_0`，不出变体 `vo_ddz_pass_2~3`、压牌回应「大你」「管上」「压死」`vo_ddz_beat_1~3`；叫地主 `vo_ddz_call`、抢地主 `vo_ddz_rob_1~3`、不抢 `vo_ddz_norob` 这 5 句保留但未接入（玩法是叫分制） |
| `audio/result/` | 斗地主结算音效：胜利 `win`、失败 `lose`、本局结束 `end` |
| `audio/mj/` | 麻将声音 263 个。报牌人声六组：`male/`、`female/` 下各有 `sichuan/` 四川话 31 句、`cantonese/` 粤语 37 句、`mandarin/` 普通话 38 句，默认跟随玩法和出牌玩家性别，可在菜单「报牌语音」里切换；`sfx/` 是摸牌、落牌、碰、杠、胡、结算等牌桌音效 47 个；`desk/` 是换三张、定缺、翻马、流局 4 个提示音 |
| `audio/sfx/` | 大老二、十三支实录牌桌音效 46 个：发牌 `deal_*`、选牌 `pick_*`、提示 `hint`、无效 `invalid`、倒计时 `tick`、胜负结算 `round_win`、`round_lose`（两款共用）；大老二出牌、不出、报单、轮到我等 `dle_*`；十三支摆牌、开牌、每道输赢、打枪、全垒打、打和等 `sss_*` |
| `audio/levels.json` | 麻将、大老二、十三支每个声音文件的默认音量和起音跳过毫秒数，播放时读取 |
| `src/` | 演示页拆分后的代码：`index.html`、`app.css`、`app.js`，引用 `assets/` 和 `audio/`，可直接打开运行 |
| `src/motion/` | 动效试播页拆分后的代码 |
| `tools/unbundle.py` | 拆分脚本：`python3 tools/unbundle.py .`，再用 prettier 格式化 `src/` 下的 css 和 js |
| `tools/build_h5.py` | 生成 `h5.html`：`python3 tools/build_h5.py`，`index.html` 每次改动后重新运行 |

说明：`src/` 里的代码由构建产物拆分并格式化得到，变量名是压缩后的短名，没有注释；它只用来对照交互和动效，是 H5 写法，不能直接搬进小程序。
