const researchBaseline = {
  start: '2026-01-01',
  through: '2026-12-09',
  items: [
    {
      id: 'engram', title: 'Engram 条件记忆', team: 'DeepSeek 与北京大学', date: '2026-01-12', type: '模型架构 · 预印本', score: 5,
      summary: '按最近的 token 组合查询大容量嵌入表，让常见局部模式走查表路径。',
      why: '从论文原型走到了 V4.1 Flash 的大规模检查点，为模型增加了计算之外的扩容手段。',
      mechanism: '先根据相邻 token 构造 N-gram 索引，再取少量向量，通过门控并入模型的隐藏状态。与 MoE 选择一组专家计算不同，这条路径主要支出是读取表项。',
      evidence: '研究公开了查表设计与对照实验。V4.1 Flash 模型卡进一步披露了约 196B 参数的 Engram 表，这是实际采用的证据。它与早期论文实验的模型规模和训练配方不同。',
      judgment: '值得跟踪表是否适合放在较低成本的内存层级，以及在多语言分词、低频模式和高并发时的访问表现。参数总量增加，单 token 的计算量未必同比增加，部署仍须计入载入与访问成本。',
      sources: [['Engram 原论文', 'https://arxiv.org/abs/2601.07372'], ['DeepSeek V4.1 Flash 模型卡', 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash']]
    },
    {
      id: 'dflash', title: 'DFlash 块扩散推测解码', team: '加州大学圣迭戈分校 · Jian Chen 等', date: '2026-02-05', type: '推理 · ICML 论文', score: 5,
      summary: '小模型一次提出多个草稿 token，再由原目标模型并行验证。',
      why: '可跨基础模型和推理后端复用，已有公开检查点以及 GPU、TPU 两种生态的实作。',
      mechanism: '块扩散草稿模型从同一前缀并行提出后续若干位置。目标模型对候选进行验证并接受符合采样规则的前缀，减少生成一段内容所需的串行目标模型调用。',
      evidence: '论文给出了多个模型和服务框架的实验。NVIDIA 提供了覆盖多种模型家族的预训练草稿，Google 也公开了与研究团队合作的 vLLM TPU 方案。不同文章的加速倍数采用不同基线。',
      judgment: '它把扩散的并行优势用在可落地的环节。对于低延迟解码，重点看草稿接受率和验证成本；大批量、高负载或分布外提示不能直接套用低并发结果。',
      sources: [['ICML 论文', 'https://proceedings.mlr.press/v306/chen26bv.html'], ['NVIDIA 检查点与实验', 'https://developer.nvidia.com/blog/boost-inference-performance-up-to-15x-on-nvidia-blackwell-using-dflash-speculative-decoding/'], ['Google TPU 集成', 'https://developers.googleblog.com/supercharging-llm-inference-on-google-tpus-achieving-3x-speedups-with-diffusion-style-speculative-decoding/']]
    },
    {
      id: 'llada21', title: 'LLaDA2.1 文本扩散中的 token 编辑', team: '蚂蚁集团 · Inclusion AI', date: '2026-02-09', type: '模型架构 · 预印本', score: 4,
      summary: '块扩散模型可填充被遮挡的位置，也可修订已经生成的 token。',
      why: '在百亿到千亿参数级别公开了可对照的扩散生成方案，给逐 token 解码以外的路线提供证据。',
      mechanism: '生成时一次处理块中的多个位置。模型可在后续迭代修正置信度不足的已填位置，缓解早期错误锁定引起的质量下降。',
      evidence: '论文提供 16B 和 100B 级模型结果，并报告代码任务上显著的生成吞吐。数字依赖并行策略、任务与硬件，不能直接代表聊天延迟。',
      judgment: '文本扩散最值得看的是可修订和块级并行。是否能成为通用部署路线，仍须在开放式写作、工具调用、高并发和长输出中，与自回归强基线同时比较速度和质量。',
      sources: [['LLaDA2.1 原论文', 'https://arxiv.org/abs/2602.08676'], ['研究团队论文目录', 'https://www.inclusion-ai.org/LLaDA-Research/papers/']]
    },
    {
      id: 'attention-residuals', title: 'Attention Residuals 跨层注意力', team: '月之暗面 · Kimi Team', date: '2026-03-16', type: '模型架构 · 预印本', score: 4,
      summary: '当前层给早先各层或层块的表示分配权重，按需要读回信息。',
      why: '提供了一种改变深层信息流的设计，已在 Kimi K3 的旗舰规模公开落地。',
      mechanism: '把跨层残差的累加改为按内容加权聚合。Block AttnRes 将若干层聚为一块，降低保留和交换所有层输出的代价。',
      evidence: '预印本给出跨深度聚合机制与消融。Kimi K3 权重和报告随后公开，证明在 2.8T 规模采用了块级版本。K3 的整体提升还包含数据、注意力与 MoE 的变化。',
      judgment: '这项技术处理的是网络深度上的信息选择，可以与序列注意力并存。对其他模型是否划算，仍需比较相同预算下的质量、训练显存和流水线通信。',
      sources: [['Attention Residuals 论文', 'https://arxiv.org/abs/2603.15031'], ['Kimi K3 权重与技术报告', 'https://www.kimi.com/news/kimi-k3-open-source']]
    },
    {
      id: 'deepseek-csa-hca', title: 'DeepSeek V4 的 CSA / HCA 压缩注意力', team: 'DeepSeek', date: '2026-04-24', type: '模型架构 · 开放权重', score: 5,
      summary: '把长历史压成更短的 KV 表示，交替使用精细稀疏检索与高倍率压缩。',
      why: '在旗舰开放权重中验证了百万 token 路线，已有 Transformers 中可阅读的实现。',
      mechanism: 'CSA 对长历史按较小区块压缩，再用索引器挑重要块。HCA 压缩倍率更高，在短得多的历史表示上做注意力。局部窗口补保最近 token 的细节。',
      evidence: 'V4 技术说明披露了两种注意力并发布 Flash、Pro 检查点；Transformers 文档描述了对应缓存实现。官方计算量和缓存降幅以其指定的模型与长度为准。',
      judgment: '成果在于把百万上下文从规格表落到可检查的架构和权重。它适合长文档、代码与工具轨迹，但压缩后的证据召回、短输入性能与推理框架兼容性仍要分别验证。',
      sources: [['DeepSeek V4 技术报告', 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/blob/main/DeepSeek_V4.pdf'], ['Transformers 实现文档', 'https://huggingface.co/docs/transformers/main/model_doc/deepseek_v4']]
    },
    {
      id: 'natural-language-autoencoders', title: '自然语言自编码器（NLA）', team: 'Anthropic', date: '2026-05-07', type: '可解释性 · 研究发布', score: 3,
      summary: '先把模型激活翻译成自然语言，再用文字重建激活，检验描述保留了多少信息。',
      why: '为排查异常模型行为提供更易读的证据，适用条件受内部激活访问与验证方法限制。',
      mechanism: '编码端看到某处内部激活后写出描述，解码端从描述预测激活。重建或干预实验用来检验文字是否对应会影响模型行为的信息。',
      evidence: 'Anthropic 公开了方法与案例，展示它曾帮助追查异常行为相关的训练数据。不同模型、层位和行为能否同样解释，仍要依靠外部复核。',
      judgment: '文字可以加快假设形成，真正的证据仍来自干预、对照和复现。它更适合有白盒访问的模型调试工作，通用解释覆盖率尚待验证。',
      sources: [['Anthropic 研究与论文入口', 'https://www.anthropic.com/research/natural-language-autoencoders']]
    },
    {
      id: 'turboquant-serving', title: 'TurboQuant 的 vLLM 实测与部署', team: 'Google Research（算法）与 Red Hat AI（复测）', date: '2026-05-11', type: '推理 · 独立复测', score: 4,
      summary: '用更低位宽存 KV 缓存，并对比长文质量、首 token 延迟和逐 token 速度。',
      why: '把压缩论文推进到真实服务负载，给出了何时选低比特、何时保留 FP8 的证据。',
      mechanism: '先变换向量使量化更稳定，再用紧凑编码保存缓存。缓存占用下降后能容纳更多请求，读写和解码时还会付出处理量化格式的代价。',
      evidence: 'Google 2025 年先公开算法论文，2026 年发布 LLM 应用解读。Red Hat AI 5 月在 vLLM 用多个模型和请求模式实测，观察到质量、吞吐与排队时间之间有取舍。',
      judgment: '当显存容量卡住并发时值得试。部署决策最好以同样延迟目标下的并发量和任务质量为准，同时测 FP8 基线；压缩率本身无法预测端到端得失。',
      sources: [['Google Research 方法与时间线', 'https://www.research.google/blog/turboquant-redefining-ai-efficiency-with-extreme-compression/'], ['vLLM 独立复测', 'https://vllm.ai/blog/2026-05-11-turboquant']]
    },
    {
      id: 'gemma4-12b-encoder-free', title: 'Gemma 4 12B 的无独立音视觉编码器设计', team: 'Google DeepMind', date: '2026-06-03', type: '多模态 · Apache 2.0 权重', score: 4,
      summary: '将音频与图像输入直接接入语言模型，省去单独运行的深层编码器。',
      why: '提供了一个可下载的端侧多模态对照，能验证结构精简对延迟和能力的影响。',
      mechanism: '先把视觉或音频输入映射成模型可处理的表示，再由共享骨干完成后续处理。这样可以减少独立编码器模型的常驻开销；不同模态仍需要对应的输入转换。',
      evidence: 'Google 6 月 3 日明确将该设计用于 Gemma 4 12B，并公开 Apache 2.0 权重。它是该版本的披露，不能外推到 Gemma 4 所有尺寸。',
      judgment: '有助于设备端部署和统一运行时，但共享骨干也承担更多感知任务。采用前应在目标芯片上测峰值内存、首响应时间和噪声或低分辨率下的质量。',
      sources: [['Gemma 4 12B 发布说明', 'https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/'], ['Gemma 4 技术报告', 'https://arxiv.org/abs/2607.02770']]
    },
    {
      id: 'glm-indexshare', title: 'GLM-5.2 的 IndexShare', team: '智谱 Z.ai', date: '2026-06-16', type: '模型架构 · 开放权重', score: 4,
      summary: '每组四个稀疏注意力层复用历史位置的检索结果，降低长序列索引成本。',
      why: '减掉的是稀疏注意力自身的额外开销，公开权重使同类架构可以比较复用策略。',
      mechanism: '一组中的首层计算候选历史位置，后续层沿用同一候选集合，各层仍分别计算自身的注意力输出。',
      evidence: '发布说明给出 1M 上下文时每 token FLOPs 的比较以及 MIT 权重。这里的计算量口径仍需结合实际读缓存和调度性能看。',
      judgment: '适合相邻层读取位置高度重叠的设计。后续应在多跳问题和低频证据检索上对照不同复用间隔，确认节省的是重复索引而没有丢失关键位置。',
      sources: [['GLM-5.2 技术说明', 'https://z.ai/blog/glm-5.2'], ['站内 IndexShare 词条', './#indexshare']]
    },
    {
      id: 'direct-opd', title: 'Direct-OPD 迁移小模型的强化学习增益', team: '清华 AIR、字节跳动 Seed 联合团队与北京大学', date: '2026-07-06', type: '后训练 · 预印本', score: 4,
      summary: '在小模型上做强化学习，利用它训练前后策略的变化指导更大的学生模型。',
      why: '如果可扩展到更多规模，它能让大模型复用较便宜的强化学习成果。',
      mechanism: '在学生自己生成的轨迹上，比较小教师训练前后给同一个 token 的概率。相对变化提供细粒度信号，旨在转移训练带来的增益，减少照搬教师原有能力上限的影响。',
      evidence: '论文用 Qwen 系列做了推理任务实验。例如 Qwen3-1.7B 的 AIME 2024 从 48.3% 到 58.3% 是该实验设定下的结果，不能代表旗舰模型或所有任务。',
      judgment: '价值在于把小模型强化学习产生的信号保存下来再用。更大的跨规模、跨模型家族和开放式任务验证，是决定是否值得大规模迁移的下一步证据。',
      sources: [['Direct-OPD 原论文', 'https://arxiv.org/abs/2607.05394'], ['作者项目页', 'https://bytedtsinghua-sia.github.io/Direct-OPD/']]
    },
    {
      id: 'kimi-k3-kda', title: 'Kimi K3 的 KDA 混合注意力', team: '月之暗面 · Kimi Team', date: '2026-07-16', type: '模型架构 · 旗舰应用', score: 5,
      summary: '用可递推的 KDA 层承担大部分序列计算，穿插保留精确回看的注意力层。',
      why: '递推与注意力混合从论文设计走到了 2.8T 的开放旗舰，并提供内核和模型资料。',
      mechanism: 'KDA 把历史累积为可按通道衰减的矩阵状态。K3 按 3:1 混合 KDA 与 Gated MLA，使一部分层可以直接回看历史，补足压缩状态承载细节的限制。',
      evidence: '7 月 16 日发布模型，7 月 27 日公开权重、技术报告及训练基建。后续 K3.1 Pro 仍使用 KDA，同时将配套的全注意力层替换为 Gated DSA。',
      judgment: '它提供了扩大模型规模时控制长序列状态成本的工程实例。对其他系统而言，真正该复核的是长上下文质量、状态更新内核效率和高吞吐时的资源占用。',
      sources: [['K3 发布与设计', 'https://www.kimi.com/en/blog/kimi-k3'], ['权重与开源内核', 'https://www.kimi.com/news/kimi-k3-open-source'], ['K3.1 Pro 模型卡', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro']]
    },
    {
      id: 'qwen-next-host-embeddings', title: 'Qwen3.8-Next 的加速器外 N-gram 嵌入', team: '阿里巴巴 Qwen 团队', date: '2026-08-31', type: '模型架构 · 训练消融', score: 4,
      summary: '把规模较大的 N-gram 嵌入表留在加速器之外，同时按 token 稀疏取用。',
      why: '用开放检查点和消融实验披露了查表存储位置的取舍，能和 Engram、后续 Qwen4 对照。',
      mechanism: '模型保持稀疏 MoE 主体，并把大表中每个 token 使用的少量词组特征读入计算。这样可以扩充表的容量而不把整张表挤进加速器显存。',
      evidence: '报告给出 125B 主体、6B 激活及另外 51B N-gram 嵌入参数，并记录注意力、配方和训练稳定性的对比。跨代指标涉及多项改动，不能把全部差距归给查表。',
      judgment: '真正可复用的问题是怎样平衡加速器和主机内存，而不是只看模型总参数。总线带宽、读表模式和多请求批处理决定这条路线在给定机器上是否便宜。',
      sources: [['Qwen3.8-Next 技术报告', 'https://arxiv.org/abs/2608.30320'], ['公开模型卡', 'https://huggingface.co/Qwen/Qwen3.8-Flash-Next']]
    },
    {
      id: 'deepseek-csa2', title: 'DeepSeek V4.1 Flash 的 CSA2 跨层 KV 复用', team: 'DeepSeek', date: '2026-09-10', type: '模型架构 · 开放权重', score: 4,
      summary: '让不同层建立、重新索引或复用同一份缓存，并对主 KV 用 FP4 表示。',
      why: '将压缩推进到跨层复用，厂商公开了可部署的模型及多项可拆开测量的设计。',
      mechanism: 'CSA2 把层分配为 Full、Reindex、Reuse 等模式，允许相邻层共享主 KV 或候选位置。Causal Encoder-Decoder 设计还让预填充与解码走不同的计算路径。',
      evidence: '9 月 10 日先发布模型，9 月 17 日公开报告。模型卡报告全局 KV 每 token 约 890 字节，约为 V4 Flash 的四分之一。这一口径不等于推理服务的总显存。',
      judgment: '提供了为长序列缩小模型状态的实例。工程落地应把跨层共享、缓存量化和分离式推理分开对照，排查召回质量和尾延迟由哪项变化主导。',
      sources: [['DeepSeek 发布日志', 'https://api-docs.deepseek.com/updates/'], ['CSA2 技术报告', 'https://arxiv.org/abs/2609.19969'], ['站内 CSA2 词条', './#csa2']]
    },
    {
      id: 'torchtpu-serving', title: 'TorchTPU 上的原生 vLLM / SGLang 后端', team: 'Google Cloud、Inferact 与 RadixArk', date: '2026-10-20', type: '推理系统 · 开放实现', score: 4,
      summary: '让常用的 PyTorch 推理框架直接把 TPU 当作设备使用，复用原有调度与服务接口。',
      why: '减少迁移和维护第二套服务栈的工作量，为非 GPU 部署增加可用路径。',
      mechanism: 'TorchTPU 通过原生 PyTorch 设备接口及 XLA 编译连接 TPU。vLLM 和 SGLang 保留各自调度、缓存管理和服务接口，再用 TPU 实现替换底层执行。',
      evidence: 'Google 发布说明列出两个后端的代码与优化算子，并区分此前已有的 JAX 后端。支持同一个接口仍不保证同样的模型覆盖、显存与性能。',
      judgment: '对已有 PyTorch 服务栈又需要换硬件的团队价值明显。应在真实请求长度和并发下验证量化、分布式和流式功能，避免把接口兼容等同于部署可互换。',
      sources: [['Google 开发者发布说明', 'https://developers.googleblog.com/en/announcing-new-vllm-and-sglang-inference-engines-on-tpu/']]
    },
    {
      id: 'glm-loop-transformer', title: 'GLM-5.4 的 Loop Transformer', team: '智谱 Z.ai', date: '2026-11-23', type: '模型架构 · 官方技术披露', score: 4,
      summary: '在一次前向计算中让中间 28 层共享权重执行两轮，并按 token 门控更新。',
      why: '展示了如何在旗舰模型里用串行计算换取有效深度，参数与计算可分别衡量。',
      mechanism: '第一轮变换当前隐藏状态，第二轮以更新后的状态重新进入相同的层组。同一组权重在两轮共享，门控调节不同位置的更新量。',
      evidence: '智谱发布了结构说明与相关消融。公开材料可检验设计思路，能否在同延迟预算下得到稳定收益仍需更多第三方结果。',
      judgment: '有存储瓶颈但还能承受额外计算时值得评估。它复用的是网络层权重，长任务中工具与模型反复调用是另一层机制；部署应重点测解码步的串行代价。',
      sources: [['GLM-5.4 官方技术说明', 'https://z.ai/blog/glm-5.4'], ['站内 Loop Transformer 词条', './#loop']]
    },
    {
      id: 'mflashkv', title: 'MFlashKV 的 SSD 缓存预取', team: 'MiniMax', date: '2026-12-07', type: '推理系统 · 开源组件', score: 4,
      summary: '提前两层预测所需的 KV 块，让计算和远端 NVMe SSD 批量读取重叠。',
      why: '为长会话提供更低成本的缓存容量，提高并发的空间更大，迁移依赖模型和硬件配合。',
      mechanism: '在预填充与解码分离的设计中，远端 SSD 保存冷块，解码端根据 MSA2 提前给出的索引发起异步 I/O，尽量遮挡读入延迟。',
      evidence: 'MiniMax 在 M4 上报告 SSD 缓存版的每 token 延迟可接近全 HBM 基线。约 99.4% 指特定价格下 SSD 相对 HBM 的每 GB 容量成本差，整体服务成本还受网络、加速器和并发配置影响。',
      judgment: '最适合长上下文且并发较高的服务。若预取命中率不足或网络拥塞，尾延迟可能上升。此次公开的是 NVMe 读写引擎，复用仍需要匹配自己的索引和调度。',
      sources: [['开源公告与测试口径', 'https://www.minimax.io/blog/mflashkv-open'], ['MFlashKV 源码', 'https://github.com/MiniMax-AI/MFlashKV']]
    }
  ]
};
