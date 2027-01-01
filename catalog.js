const glm = 'https://z.ai/blog/glm-5.4';
const ds = 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017';
const dsReport = 'https://arxiv.org/abs/2609.19969';
const kimi = 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro';
const m4 = 'https://code.minimax.io/tools/minimax-m4';
const neon = 'https://deepmind.google/models/model-cards/gemini-4-neon/';
const argon = 'https://deepmind.google/models/model-cards/gemini-4-argon/';
const gpt = 'https://openai.com/index/introducing-gpt-6-2-astra-sol/';
const claude = 'https://www.anthropic.com/claude-fable-and-mythos-5-2';
const ds1214 = 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214';
const ds0813 = 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813';
const helium = 'https://deepmind.google/models/model-cards/gemini-helium/';
const hydrogen = 'https://deepmind.google/models/model-cards/gemini-4-hydrogen/';
const duplex = 'https://deepmind.google/models/model-cards/gemini-live-duplex-1/';
const live = 'https://deepmind.google/models/model-cards/gemini-live-1/';
const glm54Card = 'https://huggingface.co/zai-org/GLM-5.4';
const glm54Config = glm54Card+'/blob/main/config.json';
const kimiFlash = 'https://www.kimi.com/en/blog/kimi-k3-2-flash';
const kimiCode = 'https://www.kimi.com/code/docs/en/kimi-code/whats-new.html';
const claude56 = 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6';
const claudeSpec = 'https://platform.claude.com/docs/en/models/overview';
const gptLive = 'https://developers.openai.com/api/docs/models/gpt-live-1.2';
const glm53 = 'https://huggingface.co/zai-org/GLM-5.3';
const glmFlash = 'https://huggingface.co/zai-org/GLM-5.3-Flash';
const glmFlashBlog = 'https://z.ai/blog/glm-5.3-flash';
const miniFlash = 'https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash';
const miniReport = 'https://www.minimax.io/blog/m4';
const v4Report = 'https://arxiv.org/abs/2606.19348';
const models = [
  {company:'xAI / SpaceXSI',family:'Grok',region:'国外',name:'Grok 5 Beta',when:'2026-12-31',checked:'2027-01-01',latest:true,description:'限量测试 · 仅获选企业团队可用 API · 576K 上下文',tags:[],url:'https://spacexsi.com/news/grok-5',open:false},
  {company:'月之暗面',family:'Kimi',region:'国内',name:'Kimi K3.2 Flash',when:'2026-12-21',checked:'2027-01-01',latest:true,description:'Kimi Code 首发 · 已提供 API · 支持图片和视频',tags:['multimodal'],url:kimiFlash,open:false,weightStatus:'计划开放',license:'权重与许可待发布'},
  {company:'Anthropic',family:'Claude / Claude Code',region:'国外',name:'Claude Opus 5.6',when:'2026-12-21',checked:'2027-01-01',latest:true,description:'长程编程和视觉推理 · 1M 上下文',tags:[],url:claude56,open:false},
  {company:'Anthropic',family:'Claude / Claude Code',region:'国外',name:'Claude Sonnet 5.6',when:'2026-12-21',checked:'2027-01-01',latest:true,description:'通用编程与分析 · 1M 上下文',tags:[],url:claude56,open:false},
  {company:'OpenAI',family:'GPT / Voyager',region:'国外',name:'GPT-Ada',when:'2026-12-21',checked:'2027-01-01',latest:true,description:'Voyager 合作计划 · 限合作机构访问',tags:[],url:'https://openai.com/index/voyager/',open:false},
  {company:'OpenAI',family:'GPT / Daybreak',region:'国外',name:'GPT-6.2 Cyber',when:'2026-12-21',checked:'2027-01-01',latest:true,description:'安全专项模型 · 限获批组织使用',tags:[],url:'https://openai.com/index/introducing-gpt-6-2-cyber/',open:false},
  {company:'OpenAI',family:'GPT Live',region:'国外',name:'GPT-Live-1.2',when:'2026-12-18',checked:'2027-01-01',latest:true,description:'实时语音对话中接收视频输入',tags:['duplex','multimodal'],url:'https://openai.com/index/introducing-gpt-live-1-2/',open:false},
  {company:'Google DeepMind',family:'Gemini',region:'国外',name:'Gemini Helium',when:'2026-12-18',checked:'2027-01-01',latest:true,description:'基于 Hydrogen · 面向低延迟、高请求量场景',tags:['moe','transformer','multimodal'],url:helium,open:false},
  {company:'Google DeepMind',family:'Gemini Live',region:'国外',name:'Gemini Live 1',when:'2026-12-16',checked:'2027-01-01',latest:true,description:'实时多语言对话 · 128K 上下文',tags:['multimodal'],url:live,open:false},
  {company:'Google DeepMind',family:'Gemini Live',region:'国外',name:'Gemini Live Duplex 1',when:'2026-12-16',checked:'2027-01-01',latest:true,description:'边说边听，持续处理视频 · 64K 上下文',tags:['duplex','multimodal'],url:duplex,open:false},
  {company:'深度求索',family:'DeepSeek',region:'国内',name:'DeepSeek-V4.1-Flash-1214',when:'2026-12-14',checked:'2027-01-01',latest:true,description:'支持并行工具调用 · 官方 Terminal-Bench 4.1 得分 61.1',tags:['ced','csa2','engram','dspark','moe','multimodal'],url:ds1214,open:true,license:'MIT',licenseUrl:ds1214},
  {company:'深度求索',family:'DeepSeek',region:'国内',name:'DeepSeek-V4-Pro-0813',when:'2026-08-13',checked:'2027-01-01',latest:true,description:'V4 Pro 正式版 · 加入 DSpark 推测解码',tags:['csa-hca','moe','dspark'],url:ds0813,open:true,license:'MIT',licenseUrl:ds0813},
  {company:'OpenAI',family:'GPT',region:'国外',name:'GPT-6.3 Astra',when:'2026-12-11',checked:'2027-01-01',latest:true,description:'Astra 旗舰 · API 上下文 105 万 token',tags:[],url:'https://openai.com/index/introducing-gpt-6-3-astra/',open:false},
  {company:'智谱 Z.ai',family:'GLM',region:'国内',name:'GLM-5.4',when:'2026-11-23',checked:'2027-01-01',latest:true,description:'中间 28 层执行两轮 · 754B 参数（权重仓库口径）',tags:['loop','moe'],url:glm54Card,open:true,license:'GLM-5.4 License',licenseUrl:glm54Card+'/blob/main/LICENSE'},
  {company:'深度求索',family:'DeepSeek',region:'国内',name:'DeepSeek-V4.1-Flash-1017',when:'2026-10-17',checked:'2027-01-01',latest:false,description:'1017 快照 · 官方 Terminal-Bench 4.1 得分 39.2',tags:['ced','csa2','engram','dspark','moe','multimodal'],url:ds,open:true,license:'MIT',licenseUrl:ds},
  {company:'月之暗面',family:'Kimi',region:'国内',name:'Kimi K3.1 Pro',when:'2026-10-23',checked:'2027-01-01',latest:true,description:'2.8T 总参数 · 每 token 激活 104B',tags:['kda','dsa','moe','multimodal'],url:kimi,open:true,license:'Kimi K3.1-Pro License',licenseUrl:kimi+'/blob/main/LICENSE'},
  {company:'MiniMax',family:'M 系列',region:'国内',name:'MiniMax M4',when:'2026-12-04',checked:'2027-01-01',latest:true,description:'2.74T 总参数 · 每 token 激活 66B',tags:['msa2','moe','multimodal'],url:m4,open:false,weightStatus:'计划开放',license:'待安全评估后发布'},
  {company:'OpenAI',family:'GPT',region:'国外',name:'GPT-6.2 Astra',when:'2026-11-17',checked:'2027-01-01',latest:false,description:'6.2 系列能力旗舰',tags:[],url:gpt,open:false},
  {company:'Anthropic',family:'Claude / Claude Code',region:'国外',name:'Claude Fable 5.2',when:'2026-11-09',checked:'2027-01-01',latest:true,description:'Claude Code 可用 /model fable 选择',tags:[],url:claude,open:false},
  {company:'Google DeepMind',family:'Gemini',region:'国外',name:'Gemini 4 Neon',when:'2026-11-18',checked:'2027-01-01',latest:false,description:'模型卡版本 · 100 万 token 上下文',tags:['moe','transformer','multimodal'],url:neon,open:false},
  {company:'xAI / SpaceXSI',family:'Grok',region:'国外',name:'Grok 4.7',when:'2026-09-21',checked:'2027-01-01',latest:false,description:'正式版 · 500K 上下文 · 面向编码与知识工作',tags:[],url:'https://spacexsi.com/news/grok-4-7',open:false},
  {company:'OpenAI',family:'GPT',region:'国外',name:'GPT-6.2 Sol',when:'2026-11-17',checked:'2027-01-01',latest:true,description:'与 6.2 Astra 同日发布的效率型号',tags:[],url:gpt,open:false},
  {company:'Anthropic',family:'Claude',region:'国外',name:'Claude Mythos 5.2',when:'2026-11-09',checked:'2027-01-01',latest:true,description:'与 Fable 共享基座 · 限授权组织',tags:[],url:claude,open:false},
  {company:'MiniMax',family:'M 系列',region:'国内',name:'MiniMax M3.1 Flash',when:'2026-10-19',checked:'2027-01-01',latest:true,description:'约 428B 总参数 · 每 token 激活 23B',tags:['msa','moe','dspark','multimodal'],url:miniFlash,open:true,license:'MiniMax Community License',licenseUrl:miniFlash+'/blob/main/LICENSE'},
  {company:'Anthropic',family:'Claude',region:'国外',name:'Claude Haiku 5.5',when:'2026-10-07',checked:'2027-01-01',latest:true,description:'高并发、低延迟任务 · 1M 上下文',tags:[],url:'https://www.anthropic.com/claude-haiku-5-5',open:false},
  {company:'智谱 Z.ai',family:'GLM',region:'国内',name:'GLM-5.3-Flash',when:'2026-08-26',checked:'2027-01-01',latest:true,description:'320B 总参数 · 每 token 激活 18B · 线性与稀疏注意力混用',tags:['indexpool','moe','multimodal'],url:glmFlashBlog,open:true,license:'MIT',licenseUrl:glmFlash+'/blob/main/LICENSE'},
  {company:'智谱 Z.ai',family:'GLM',region:'国内',name:'GLM-5.3',when:'2026-08-14',checked:'2027-01-01',latest:false,description:'沿用 GLM-5.2 基座 · 主要改进来自后训练',tags:['indexshare','moe','mtp'],url:'https://z.ai/blog/glm-5.3',open:true,license:'GLM-5.3 License',licenseUrl:glm53+'/blob/main/LICENSE'},
  {company:'智谱 Z.ai',family:'GLM',region:'国内',name:'GLM-5.2',when:'2026-06-16',checked:'2027-01-01',latest:false,description:'历史对照 · 100 万 token 上下文',tags:['indexshare','moe','mtp'],url:'https://z.ai/blog/glm-5.2',open:true,license:'MIT',licenseUrl:'https://huggingface.co/zai-org/GLM-5.2'},
  {company:'深度求索',family:'DeepSeek',region:'国内',name:'DeepSeek-V4-Pro',when:'2026-04-24',checked:'2027-01-01',latest:false,description:'Pro 预览版 · 8 月发布正式版',tags:['csa-hca','moe','mtp'],url:'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro',open:true,license:'MIT',licenseUrl:'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro'}
];
// 分支决定最新标记的范围。没有可靠数据时，界面显示未核实。
const specs = {
  'Grok 5 Beta': {branch:'Grok',context:'576,000（输入与输出合计）',inference:'图文输入，文本输出',cost:'grok-5-beta 仅向获选企业开放。测试期折扣与正式定价应分开估算。',ref:'https://docs.grok.com/developers/models/grok-5-beta'},
  'Claude Haiku 5.5': {branch:'Haiku',context:'1M',inference:'API 最大输出 128K',ref:claudeSpec},
  'MiniMax M3.1 Flash': {branch:'Flash',params:'总计约 428B',active:'23B',context:'1M',attention:'全层 MSA',inference:'随权重提供 DSpark 草稿头',cache:'按查询组选择 KV 块',ref:'https://www.minimax.io/blog/minimax-m31f'},
  'GLM-5.3-Flash': {branch:'Flash',params:'总计 320B',active:'18B',context:'1,048,576',attention:'线性注意力 + 稀疏注意力',cache:'IndexPool 每 4 个索引键合并为 1 个',inference:'每个 MoE 层从 288 个路由专家选 8 个，另有 1 个共享专家',ref:glmFlash+'/blob/main/config.json'},
  'GLM-5.3': {branch:'GLM',params:'约 753B（权重仓库口径）',context:'1,048,576',attention:'IndexShare',inference:'MTP',cost:'与 GLM-5.2 共享基座。后训练改变能力，不能据此推断每个 token 的计算量降低。',ref:glm53,research:'glm-indexshare'},
  'Kimi K3.2 Flash': {branch:'Flash',context:'1,048,576',cost:'按 Kimi Code 首次上线日收录。适合高频任务，官方尚未披露层结构与单次激活参数。',ref:kimiCode},
  'Claude Opus 5.6': {branch:'Opus',context:'1M',inference:'API 最大输出 128K',cost:'标准 API 每百万输入 / 输出 token 为 4 / 20 美元，实际任务还受工具调用和缓存影响。',ref:claudeSpec},
  'Claude Sonnet 5.6': {branch:'Sonnet',context:'1M',inference:'API 最大输出 128K',cost:'标准 API 每百万输入 / 输出 token 为 2 / 10 美元，多轮工具调用可能增加输入量。',ref:claudeSpec},
  'GPT-Ada': {branch:'Voyager'},
  'GPT-6.2 Cyber': {branch:'Cyber',ref:'https://deploymentsafety.openai.com/gpt-6-2-cyber'},
  'GPT-Live-1.2': {branch:'Live',inference:'持续接收音视频，实时输出语音',cost:'按会话时长计费，共享视频和纯语音的费率不同。',ref:gptLive},
  'Gemini Helium': {branch:'Gemini',context:'1M',inference:'同步默认最高输出 128K，后台长解码共用 1M 窗口',cost:'适合大量短任务。比较成本时还要统计完成一次任务实际生成的 token。',ref:hydrogen},
  'Gemini Live 1': {branch:'Live',context:'128K',inference:'音频和文本输出',cost:'基于 Gemini 3 Pro 并引入 Hydrogen 能力。需测长会话的音视频输入费用。',ref:'https://deepmind.google/models/model-cards/gemini-3-pro/'},
  'Gemini Live Duplex 1': {branch:'Live Duplex',context:'64K',inference:'全双工音视频输入与语音输出',cost:'基于 Gemini 3 Pro 并引入 Hydrogen 能力。需测打断延迟和误停率。',research:'gemini-live-duplex',ref:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/'},
  'DeepSeek-V4.1-Flash-1214': {branch:'Flash',params:'骨干 552B，另有 Engram 196B（基座口径）',active:'预填充 8B / 解码 16B',context:'1M',attention:'CSA2',cache:'跨层 KV 复用 · FP4 KV',inference:'20 层因果编码器 + 20 层解码器，支持 DSpark',cost:'与 1017 的公开文本模型配置一致。官方测试中，输出长度相近，并行调用减少了工具往返和等待时间。',ref:dsReport,research:'ds-flash-1214-parallel'},
  'DeepSeek-V4-Pro-0813': {branch:'V4 Pro',params:'预览版基座 1.6T，另有 DSpark',active:'基座 49B',context:'1M',attention:'CSA + HCA',inference:'DSpark 推测解码',cost:'额外的草稿计算能否带来收益取决于接受率和批次大小。',ref:'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro',research:'deepseek-csa-hca'},
  'GPT-6.3 Astra': {branch:'Astra',context:'1,050,000',inference:'API 最大输出 128,000',ref:'https://developers.openai.com/api/docs/models/gpt-6.3-astra'},
  'GPT-6.2 Astra': {branch:'Astra',context:'1,050,000',inference:'API 最大输出 128,000',ref:'https://developers.openai.com/api/docs/models/gpt-6.2-astra'},
  'GPT-6.2 Sol': {branch:'Sol',context:'1,050,000',inference:'API 最大输出 128,000',ref:'https://developers.openai.com/api/docs/models/gpt-6.2-sol'},
  'GLM-5.4': {branch:'GLM',params:'754B（权重仓库口径）',context:'1,048,576',attention:'稀疏注意力',cache:'第二轮复用首轮选出的注意力索引',inference:'每个 MoE 层从 256 个路由专家选 8 个，另有 1 个共享专家',ref:glm54Config,cost:'复用层权重，第二轮依赖第一轮结果，需关注串行延迟。',research:'glm-loop-transformer'},
  'GLM-5.2': {branch:'GLM',params:'约 753B（权重仓库口径）',context:'1,048,576',attention:'IndexShare',ref:'https://huggingface.co/zai-org/GLM-5.2/blob/main/config.json',cache:'每四层共用索引结果',inference:'MTP',cost:'减少索引计算，仍需读取候选 KV。',research:'glm-indexshare'},
  'DeepSeek-V4-Pro': {branch:'V4 Pro',params:'总计 1.6T',active:'49B',context:'1M',attention:'CSA + HCA',cache:'分层压缩 KV',inference:'MTP',cost:'计算稀疏，仍需容纳全部专家权重。',research:'deepseek-csa-hca'},
  'DeepSeek-V4.1-Flash-1017': {branch:'Flash',params:'骨干 552B，另有 Engram 196B（基座口径）',active:'预填充 8B / 解码 16B',context:'1M',attention:'CSA2',cache:'跨层 KV 复用 · FP4 KV',inference:'20 层因果编码器 + 20 层解码器，支持 DSpark',cost:'与 1214 比较时，分开统计首 token 延迟、生成速度和工具等待时间。两版跑分见 1214 模型卡。',ref:ds1214,research:'deepseek-csa2'},
  'Kimi K3.1 Pro': {branch:'Pro',params:'总计 2.8T',active:'104B',context:'1,048,576',attention:'69 层 KDA + 24 层 Gated DSA',cache:'递推状态与稀疏检索',cost:'递推层控制缓存增长，专家并行仍需跨卡调度。',research:'kimi-k3-kda'},
  'MiniMax M4': {branch:'M',params:'总计 2.74T',active:'66B',context:'1M',attention:'68 层 MSA2',cache:'MFlashKV 将冷块卸载到 SSD，热块及索引留在显存',inference:'提前两层预测索引，预取 KV',ref:miniReport,cost:'预取收益取决于命中率、带宽与并发。',research:'msa2'},
  'Claude Fable 5.2': {branch:'Fable',context:'1M',inference:'API 最大输出 128K',ref:claudeSpec},
  'Claude Mythos 5.2': {branch:'Mythos',context:'1M',inference:'API 最大输出 128K',ref:claudeSpec},
  'Gemini 4 Neon': {branch:'Gemini',context:'1M',inference:'同步默认最高输出 64K，后台长解码共用 1M 窗口',cost:'多模态输入共用上下文预算。'},
  'Grok 4.7': {branch:'Grok',context:'500,000',inference:'图文输入，文本输出',ref:'https://docs.grok.com/developers/models/grok-4.7'}
};
const terms = [
  {id:'engram',name:'Engram',cn:'按短语查表的条件记忆',flow:'读取相邻 token → 构造短序列 → 哈希查表 → 结合上下文决定写入量',
   how:'遇到常见的连续词组时，模型可以从训练得到的向量表中读取特征。DeepSeek V4.1 Flash 用长度为 2、3、4 的 token 序列查表，再用当前隐藏状态调节读出的信号。它记住的是训练中学到的模式，和会话中的 KV 缓存用途不同。',
   tradeoff:'基座报告单列 552B 骨干和 196B 条件记忆。每个位置只读取少数表项，因此不能把整张表计入单个 token 的激活参数。部署时仍需为表分配存储，并考虑查表的带宽。',sources:[['Engram 原始论文','https://arxiv.org/abs/2601.07372'],['V4.1 Flash 技术报告',dsReport],['1017 配置',ds+'/blob/main/config.json'],['1214 配置',ds1214+'/blob/main/config.json']]},
  {id:'csa-hca',name:'CSA + HCA',cn:'两种压缩程度的长程注意力',flow:'近期 token 保留滑动窗口 → 更早的历史压缩成 KV → 按层选择检索方式',
   how:'DeepSeek V4 Pro 在不同层使用两种方式。CSA 先压缩历史，再借助索引器挑选与当前问题相关的条目。HCA 把更长的片段压成一个条目，读取全部可见的压缩条目。两者都保留近期窗口，方便找回局部细节。',
   tradeoff:'CSA 要付出筛选候选的计算开销，HCA 的高压缩率会降低细节分辨率。比较 V4 Pro 与 V4.1 Flash 时，还要区分后者 CSA2 的跨层复用。',sources:[['DeepSeek V4 技术报告',v4Report],['0813 正式版',ds0813]]},
  {id:'indexpool',name:'IndexPool',cn:'压缩稀疏注意力的索引键',flow:'对 4 个索引键加权池化 → 用压缩索引检索历史 → 读取相关内容',
   how:'GLM-5.3-Flash 用线性注意力更新局部状态，再用稀疏注意力查找较远的内容。IndexPool 将索引器的 4 个键合并成 1 个，减少长上下文里要打分的候选数量。',
   tradeoff:'池化会让索引更粗，细小差异可能被合并。四合一只针对索引键，不能据此将整套 KV 缓存或推理时间按四分之一估算。',sources:[['智谱 GLM-5.3-Flash 技术说明',glmFlashBlog],['模型卡',glmFlash]]},
  {id:'msa',name:'MSA',cn:'按查询组选择历史块的稀疏注意力',flow:'将历史 KV 分块 → 各查询组独立评分 → 选取高分块 → 块内计算注意力',
   how:'MiniMax 将共享键值的查询头分组。每组用轻量索引分支挑选本组需要的历史块，再由主分支在这些块内计算注意力。M3.1 Flash 的所有注意力层都采用 MSA。',
   tradeoff:'按块读取能减少长文档中的访存。若只需要块中的几个位置，其余内容仍会随块读入。M4 的 MSA2 还会提前预测后续层需要的块。',sources:[['MSA 论文','https://arxiv.org/abs/2606.13392'],['MiniMax M3.1 Flash 模型卡',miniFlash],['M4 技术说明',miniReport]]},
  {id:'duplex',name:'Full Duplex',cn:'说话时仍能听见并看见',flow:'连续音视频输入 → 更新对话状态 ↔ 生成语音与文本',
   how:'输出回答时继续接收输入。用户插话或屏幕变化时，系统可以调整接下来要说的内容。Gemini Live Duplex 1 支持实时重叠对话，具体网络结构和打断判定细节未披露。',
   tradeoff:'需要持续传输和处理音视频。除了首段音频延迟，还应评估打断反应时间、背景噪声引起的误停，以及输入输出争用网络时的表现。',sources:[['GPT Live 模型卡',gptLive],['Google 模型卡',duplex],['实时对话与全双工评测','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/']]},
  {id:'dspark',name:'DSpark',cn:'集成在权重包中的推测解码模块',flow:'生成候选 token → 主模型并行验证 → 接受匹配的前缀 → 继续生成',
   how:'V4 Pro 正式版在预览版结构上增加了 DSpark。V4.1 Flash 用三层草稿网络提出候选，并根据置信度选择验证长度。MiniMax M3.1 Flash 也随权重提供了 DSpark 草稿头。启用支持它的推理后端后，可提出多个候选 token，交由主模型验证。',
   tradeoff:'每轮接受多个候选可以减少串行解码次数。如果接受率低，草稿生成和验证反而会增加开销。测试时要保持相同负载并比较开启和关闭模块后的生成吞吐与延迟。',sources:[['V4 Pro 正式版模型卡与运行示例',ds0813],['DeepSeek V4.1 Flash 技术报告',dsReport],['MiniMax M3.1 Flash 模型卡',miniFlash]]},
  {id:'loop',name:'Loop Transformer',cn:'沿深度复用同一组层',flow:'输入表示 → 中间层组 F → 更新隐藏状态 → 再经过 F → 后续层',
   how:'在 GLM-5.4 里，中间 28 层在一次前向传播中运行两轮。两轮读取同一组权重，但第二轮接收已经加工过的隐藏状态。模型用逐 token 的门控调节每轮的更新幅度，因此同一段文本里的不同位置可以保留不同程度的旧信息。',
   tradeoff:'前段 26 层和尾段 24 层各运行一次，中间 28 层运行两次，合计执行 106 次层计算，存储 78 层权重。第二轮可沿用首轮的注意力索引。代价是第二轮依赖第一轮的结果，会增加串行计算。循环发生在生成一个 token 的内部；应用层调用工具再向模型提问，是另一个层次的循环。',sources:[['GLM-5.4 技术说明',glm],['公开配置',glm54Config]]},
  {id:'ced',name:'CED',cn:'因果编码器与解码器',flow:'已知上下文 → 因果编码器 → 中间表示 → 解码器 → 下一个 token',
   how:'DeepSeek 将 40 层骨干分成 20 层因果编码器和 20 层解码器。因果约束使每个文本位置只能利用当前位置及之前的信息。预填充处理已有提示词，逐步解码则反复预测后续 token，两阶段走过的计算路径可以不同。',
   tradeoff:'官方分别统计预填充和解码激活参数，约为 8B 和 16B。评估部署成本要分开看首个 token 的等待时间与后续生成速度。',sources:[['DeepSeek 技术报告',dsReport],['发布模型卡',ds]]},
  {id:'csa2',name:'CSA2',cn:'第二代压缩稀疏注意力',flow:'历史表示 → 压缩 KV → 索引候选 → 在入选位置计算注意力',
   how:'生成下一个 token 时，模型需要读取历史位置的键和值（KV）。CSA2 压缩长程历史，并安排不同层负责建立缓存、重新索引或复用已选位置。这样，相邻层可以共享一部分 KV 和检索工作。',
   tradeoff:'压缩与跨层复用减少缓存容量和读取量。选择过少或重复沿用同一组候选，会限制某一层找回细节的机会。DeepSeek 在 V4.1 Flash 中配合 FP4 KV 缓存进一步压缩显存。',sources:[['DeepSeek 技术报告',dsReport]]},
  {id:'moe',name:'MoE',cn:'稀疏混合专家',flow:'一个 token → 路由器评分 → 选中少数专家 → 加权合并输出',
   how:'在混合专家层，许多前馈网络各有一组权重。路由器按当前 token 的表示选择要参与的专家。Kimi K3.1 Pro 每个 token 从 896 个路由专家中选择 16 个，另有两个共享专家参与计算。',
   tradeoff:'总参数描述整个模型需要容纳的权重，激活参数描述单个 token 经过的那部分。少量专家参与能节省计算，但部署仍要考虑全部权重的存放、跨卡传输和热门专家的负载。各厂商可采用不同的专家数量与路由规则。',sources:[['Kimi 模型卡',kimi],['GLM-5.4 专家配置',glm54Config],['Gemini 架构说明',argon],['MiniMax 技术说明',m4],['智谱 Flash 配置',glmFlash+'/blob/main/config.json']]},
  {id:'kda',name:'KDA',cn:'Kimi Delta Attention',flow:'旧状态 → 按通道衰减 → 写入当前键值的修正量 → 查询新状态',
   how:'KDA 将历史聚合到可递推更新的矩阵状态中。模型可以对不同通道调节遗忘强度，并通过 delta 更新修正当前键对应的信息。逐 token 解码时，这些层可以继续更新状态，无需重新访问每个历史 token。',
   tradeoff:'固定大小的状态节省长序列读取，但早期细节可能在反复更新中被压缩。Kimi K3.1 Pro 将 69 层 KDA 与 24 层 Gated DSA 搭配，让部分层仍能按位置检索历史。',sources:[['Kimi K3.1 Pro 架构表',kimi]]},
  {id:'dsa',name:'Gated DSA',cn:'带门控的稀疏检索注意力',flow:'查询 → 索引器挑选历史位置 → 计算注意力 → 门控输出',
   how:'索引器先低成本筛出当前查询最值得读取的位置，主注意力再在这些候选上计算权重。输出门控调节注意力结果向后续网络传递的幅度。在 Kimi K3.1 Pro 中，这些层替换了 K3 的全注意力 Gated MLA 层。',
   tradeoff:'筛选候选能降低长上下文中的读取成本，但索引器本身也消耗计算。若重要位置没有入选，当前层就无法通过该次稀疏读取恢复其值。',sources:[['Kimi 模型卡与配置',kimi]]},
  {id:'msa2',name:'MSA2',cn:'MiniMax 第二代稀疏注意力',flow:'历史分块 → 预测相关块 → 提前搬运缓存 → 对入选块做注意力',
   how:'M4 的 68 个注意力层都采用 MSA2。索引分支按块评估历史信息，主分支只读取入选块的 KV。模型还可以提前两层预测所需索引，让系统在真正用到缓存前启动预取。',
   tradeoff:'按块搬运能减少零散访存，提高长上下文解码的带宽利用率。块越大，一次读取也可能夹带越多无关 token；预取收益还取决于索引预测与实际访问能否对齐。',sources:[['MiniMax M4 架构说明',miniReport]]},
  {id:'transformer',name:'Transformer',cn:'注意力与前馈网络组成的骨干',flow:'位置表示 → 注意力汇聚上下文 → 前馈变换 → 下一层',
   how:'注意力层用当前位置的查询与其他位置的键计算相关程度，再按权重汇聚值。前馈网络对每个位置的表示做非线性变换。多层堆叠后，每个位置可以逐步整合更复杂的上下文。',
   tradeoff:'Transformer 描述骨干结构，MoE 描述其中一些层的计算分配，两种标签可以同时成立。Gemini 4 Neon 的模型卡将架构说明指向 Carbon，后者继续引用 Argon；公开材料支持这一结构层级，未给出 Neon 的逐层尺寸。',sources:[['Helium 模型卡',helium],['Hydrogen 模型卡',hydrogen],['Neon 模型卡',neon],['Carbon 模型卡','https://deepmind.google/models/model-cards/gemini-4-carbon/'],['Argon 架构说明',argon]]},
  {id:'multimodal',name:'原生多模态',cn:'同一个模型处理不同模态',flow:'文本、图像等输入 → 模态表示 → 在模型内联合处理 → 输出',
   how:'模型把不同形式的输入映射到内部表示，在训练过程中学习它们的对应关系。例如读图表时，模型需要把视觉中的曲线位置与文字问题中的指标联系起来。',
   tradeoff:'原生多模态说明模型可以联合利用不同形式的信息。各模态如何切分、使用哪种编码器、在哪些层融合，需以具体模型披露为准。图像和视频还会占用上下文与计算预算。',sources:[['Kimi Flash 说明',kimiFlash],['Kimi API 更新记录','https://platform.kimi.com/docs/changelog'],['Kimi K3.1 Pro',kimi],['MiniMax M4',m4],['MiniMax M3.1 Flash',miniFlash],['GLM-5.3-Flash',glmFlashBlog],['GPT Live 说明',gptLive],['Gemini 模型卡',neon],['Gemini 架构说明',argon],['Live 1',live],['Live Duplex 1',duplex],['DeepSeek Flash',ds1214]]},
  {id:'indexshare',name:'IndexShare',cn:'多层共用稀疏注意力索引',flow:'计算一次索引 → 在一组稀疏注意力层间复用',
   how:'长序列中的稀疏注意力需要先筛出值得关注的历史位置。GLM-5.2 每四个稀疏注意力层复用同一个索引器的结果，减少重复选择位置的开销，各层仍然基于自己的表示进行后续计算。',
   tradeoff:'当连续层需要相似的历史内容时，共享能摊薄索引成本。共用候选也会降低每层独立选择位置的自由度。它复用的是检索结果，Loop Transformer 复用的是层权重。',sources:[['GLM-5.2 技术说明','https://z.ai/blog/glm-5.2'],['GLM-5.3 基座说明',glm53]]},
  {id:'mtp',name:'MTP',cn:'多 token 预测',flow:'当前表示 → 预测后续多个位置 → 生成候选 → 主模型验证',
   how:'常规自回归训练的直接目标是下一个 token。MTP 为更远的位置增加预测目标，训练模型提前表达后续信息。推理时，配套预测模块可以提出一段草稿，由主模型验证并接受匹配的前缀。',
   tradeoff:'一次验证若能接受多个 token，生成同样长度的回答就可能需要更少的串行步骤。额外预测和验证也有开销，实际提速取决于接受率、批大小和推理实现。',sources:[['GLM-5.2 技术说明','https://z.ai/blog/glm-5.2'],['GLM-5.3 基座说明',glm53],['DeepSeek V4 Pro 模型卡','https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro']]}
];
