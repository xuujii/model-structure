const researchIssues = [
  {
    start: '2026-11-30',
    end: '2026-12-06',
    items: [
      {
        id: 'msa2', title: 'MSA2 块稀疏注意力', team: 'MiniMax', date: '2026-12-04', type: '模型架构 · 预印本', score: 5,
        summary: '把历史 token 按块筛选，只精读入选块，让长上下文注意力更适合硬件并行。',
        why: '已用于万亿参数 M4 全部注意力层，直接瞄准长上下文的显存和带宽。',
        mechanism: '轻量索引分支先找最相关的历史块，主注意力读取入选块的 KV。相邻层能共享缓存，提前预测下一批要读的块，使索引也能指导系统预取。',
        evidence: '论文报告，M4 每 token 每层的 KV 缓存降到 M3 的约四分之一。与上一代 MSA 相比，FP8 预填充和解码中的稀疏注意力核分别达到 4.48 倍和 8 倍的计算吞吐。这一口径只覆盖注意力核。',
        judgment: '它已经在旗舰规模上协同改变了注意力结构与缓存访问方式，可能影响后续长上下文模型的设计。跨框架的收益仍要看随机访问、并发量、端到端延迟，以及稀疏检索能否保住分散证据。',
        sources: [['arXiv 论文', 'https://arxiv.org/abs/2612.07395'], ['M4 技术说明', 'https://code.minimax.io/tools/minimax-m4'], ['站内 MSA2 词条', './#msa2']]
      },
      {
        id: 'qwen4', title: 'Qwen4 的混合注意力与 N-gram 查表', team: '阿里巴巴 Qwen 团队', date: '2026-12-04', type: '模型架构 · 开放权重', score: 4,
        summary: '用多层递归状态做低成本上下文更新，并穿插稀疏回看；额外嵌入表表达短 token 组合。',
        why: 'Apache 2.0 权重与首发推理支持，使团队能较快独立验证这类混合架构。',
        mechanism: '语言骨干每四层配置三层 Gated DeltaNet 和一层 Qwen Sparse Attention。前者递推更新历史状态，后者选取历史位置回看原始信息。第二层的 N-gram 嵌入表查找相邻二元和三元 token 组合，为当前表示增加局部信息。',
        evidence: '官方模型卡给出约 35B 主体参数，另有约 20B N-gram 嵌入和 2B MTP。发布时已覆盖 Transformers、vLLM、SGLang 与 llama.cpp 等。不同运行时支持的精度与能力仍有差异。',
        judgment: '最值得看的是短程局部知识、可递推状态、稀疏精确回看的组合。较少的激活参数有助于控制计算，巨大的查表仍有存储与访存成本，端侧表现取决于量化和实际内存带宽。',
        sources: [['Qwen 官方模型卡', 'https://huggingface.co/Qwen/Qwen4-35B-A3B'], ['Hugging Face 架构与推理解读', 'https://huggingface.co/blog/qwen4']]
      },
      {
        id: 'molmo3', title: 'Molmo 3 的 3D 视觉定位', team: 'Ai2（Allen Institute for AI）', date: '2026-12-03', type: '多模态 · 开放模型与数据', score: 4,
        summary: '在同一视觉语言模型中处理图像、视频和多个视角，并回答物体在三维空间的哪里。',
        why: '权重、数据与代码一起公开，为机器人感知和空间推理提供了可复用的基线。',
        mechanism: '模型把视觉问答与二维指点、跨视角定位、场景几何等任务共同训练。给它从不同方向拍的图片，可以要求它把各图中的证据对应到同一个物体或位置。',
        evidence: '论文报告多项几何与定位任务的提升，包括相机参数、深度、跨视角指点和 3D 检测。发布同时提供训练数据和代码，使其他团队能检查数据与任务设计。',
        judgment: '对需要模型说清“在哪儿”的团队有直接价值。离真实场景中可靠行动还有一段距离，需在陌生视角、遮挡和传感器变化下测定位误差，并独立验证动作成功率。',
        sources: [['Ai2 发布说明', 'https://allenai.org/blog/molmo3'], ['Molmo 3 技术论文', 'https://allenai.org/papers/molmo3']]
      },
      {
        id: 'forge-v2', title: 'Forge V2.0 的长任务强化学习', team: 'MiniMax', date: '2026-12-04', type: '模型训练 · 技术报告', score: 3,
        summary: '预测长短不一的智能体轨迹，调度生成与训练资源，并让稀疏注意力复用分支的公共前缀。',
        why: '揭示大规模智能体后训练的具体瓶颈，公开结果以 MiniMax 自身系统为主。',
        mechanism: '训练智能体要先生成带工具调用的任务轨迹。极长轨迹容易拖住整个批次。Forge V2.0 用预测调度安排长任务，并使用 Tree-MSA 在稀疏注意力中复用分支共享的上下文，减少重复计算。',
        evidence: '发布文章说明该系统服务于 M4 的大规模后训练，并展示内部训练曲线和不同组件的对照。公开材料可供复核设计思路，端到端数据依赖所用模型、任务与集群。',
        judgment: '对已经在规模化训练智能体的团队，按任务长度调度和复用公共轨迹很有启发。资源较小的团队可以先验证单项设计的收益，再决定是否引入完整调度体系。',
        sources: [['MiniMax Forge V2.0 训练报告', 'https://www.minimax.io/blog/forge-v2']]
      },
      {
        id: 'ced-loop', title: 'CED-Loop 的循环解码器', team: '中兴通讯 · Xinyu Nan 等', date: '2026-12-04', type: '模型架构 · 预印本', score: 3,
        summary: '将因果编码器–解码器与层权重复用结合，减少解码阶段反复加载的不同权重。',
        why: '瞄准解码带宽瓶颈，但目前主要证据来自 1.7B 量级实验。',
        mechanism: '把多组独立的解码层替换成更少的物理层，再循环执行形成等效深度。举例来说，两轮执行七个解码块可保留十四次块计算，同时减少独立权重的体积。',
        evidence: '论文在以 Qwen3-1.7B 为起点的实验中，把总参数从约 1.72B 降到 1.37B，并报告 1K 和 4K 序列下的理论 KV 占用降低。仍需在更大规模和更长序列上测线上吞吐与模型质量。',
        judgment: '它提供了一个具体假设：权重读取吃紧时，可以让参数共享换取更好的驻留与带宽效率。验证时应测首 token 延迟、逐 token 延迟与质量，单凭参数减少无法判断线上提速。',
        sources: [['CED-Loop 论文与作者机构', 'https://arxiv.org/html/2612.07005v1'], ['站内 Loop Transformer 词条', './#loop'], ['站内 CED 词条', './#ced']]
      },
      {
        id: 'amazon-ergo', title: 'Ergo 的局部与全局交替注意力', team: 'Amazon Frontier Model Research', date: '2026-12-01', type: '模型架构 · 开放权重', score: 4,
        summary: '在 1.1T 参数的混合专家模型中，大部分层只看邻近 token，每四层安排一次全局注意力。',
        why: '万亿级开放权重让团队能实测局部与全局注意力的取舍，也能在不同硬件上复核推理表现。',
        mechanism: '局部层只读最近 512 个 token，全局层则可以访问整个上下文。模型还有稀疏专家路由，每个 token 选择 8 个路由专家，并经过 1 个共享专家。',
        evidence: '官方模型卡列出 1.1T 总参数、每 token 约 55B 激活参数，并发布了 BF16 权重。Transformers 的实现文档公开了注意力层的安排及专家设置。',
        judgment: '局部与全局交替并非新原理。这次值得跟踪的是它在万亿模型上的公开实现。全局层仍有长序列读取成本，第三方能否稳定复现推理速度，需要用相同精度、输入长度和并发量验证。',
        sources: [['Amazon 官方模型卡', 'https://huggingface.co/Amazon-FMR/Ergo-bf16'], ['Transformers 架构文档', 'https://huggingface.co/docs/transformers/model_doc/ergo']]
      }
    ]
  },
  {
    start: '2026-12-07', end: '2026-12-13',
    items: [
      {
        id:'allotrope', title:'Allotrope 混合精度 KV 缓存', team:'香港大学与中山大学 · Minghao Gan 等', date:'2026-12-09', type:'推理系统 · 预印本', score:4,
        summary:'让不同精度的 KV 缓存共用显存池和注意力后端，减少不同量化策略重复适配的工作。',
        why:'它直接解决了省下显存却没有提高吞吐的问题。作者覆盖了两种引擎，仍需独立部署验证。',
        mechanism:'每个请求对精度的需求可能不同。统一格式描述哪些内容需要高精度，虚拟页表把大小不同的页映射到同一个显存池。原生格式复用现有高效算子，其他格式在解码时融合反量化和注意力计算，避免把完整历史反复写回显存。',
        evidence:'作者在 vLLM 和 SGLang 上测试了 9 种策略、4 个模型、2 类 GPU。相对 FP8 服务基线，部分配置的吞吐最高达到 3.81 倍，满足 90% 延迟目标时可承受的请求速率最高为 1.84 倍。两项峰值不代表同一负载下的常态收益。',
        judgment:'做长对话服务时，先固定输出质量和延迟目标，再比较每卡可承载的请求量。小批量或短输入下，页管理与格式转换的额外开销可能抵消节省的带宽。作者在引擎中完成实验，尚不能据此判断已被上游默认采用。',
        sources:[['Allotrope 论文与实验','https://arxiv.org/abs/2612.14202']]
      },
      {
    id: 'mflashkv', title: 'MFlashKV 的 SSD 缓存预取', team: 'MiniMax', date: '2026-12-07', type: '推理系统 · 开源组件', score: 4,
    summary: '提前两层预测所需的 KV 块，让计算和远端 NVMe SSD 批量读取重叠。',
    why: '让长会话可用更便宜的缓存容量，提高并发的空间更大；迁移依赖硬件和模型配合。',
    mechanism: '稀疏注意力只用到历史缓存的一部分。预填充与解码分离后，远端 SSD 保存冷块，解码端根据 MSA2 提前给出的索引发起异步 I/O。热块和即将用到的数据留在或回到加速器附近。',
    evidence: '官方在 M4 的测试中报告，SSD 缓存版在输出 token 延迟等指标上可贴近全 HBM 基线。约 99.4% 指特定价格假设下 SSD 相对 HBM 的每 GB 容量成本差，整体服务成本还受网络、加速器和并发配置影响。',
    judgment: '最适合长期运行且并发较高的长上下文服务。若预取命中率不够或网络拥塞，尾延迟可能上升。此次公开的是远端 NVMe 读写引擎，复用时还需要配套索引和调度。',
    sources: [['开源公告与测试口径', 'https://www.minimax.io/blog/mflashkv-open'], ['MFlashKV 源码', 'https://github.com/MiniMax-AI/MFlashKV']]
  }
    ]
  }
];
