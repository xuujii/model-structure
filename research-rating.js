// 首次收录的编辑评分。各维度是直接计入百分制的分值，不能用复评覆盖。
const firstRatings = {
  'torchspec-scaling': [20, 22, 15, 14, 9],
  'atrium-kv': [22, 23, 12, 12, 8],
  'cips': [21, 20, 9, 14, 8],
  'basil-1b': [22, 19, 9, 12, 9],
  'psa-keys-before-queries': [19, 19, 7, 12, 8],
  'perplexity-hydra': [22, 21, 15, 13, 8],
  'm4-staged-mopd': [21, 23, 16, 13, 8],
  'artrl': [23, 21, 10, 14, 9],
  'ds-flash-1214-parallel': [14, 22, 18, 14, 8],
  'cokv': [22, 22, 9, 13, 8],
  'gemini-live-duplex': [20, 20, 15, 11, 7],
  'coda-kv': [21, 21, 9, 13, 8],
  'flashprove-dec': [22, 17, 6, 13, 9],
  engram:                        [24,23,18,13,9],
  dflash:                        [23,23,24,14,10],
  llada21:                       [22,20, 9,12,8],
  'attention-residuals':         [22,19,17,14,9],
  'deepseek-csa-hca':            [23,24,21,13,9],
  'natural-language-autoencoders':[21,14, 8,10,6],
  'turboquant-serving':          [18,18,19,14,10],
  'gemma4-12b-encoder-free':     [20,19,15,11,9],
  'glm-indexshare':              [18,21,15,11,9],
  'direct-opd':                  [22,20, 8,14,7],
  'kimi-k3-kda':                 [23,23,19,13,9],
  'qwen-next-host-embeddings':   [19,20,15,11,8],
  'deepseek-csa2':               [22,24,17,11,9],
  'torchtpu-serving':            [16,19,20,10,9],
  'glm-loop-transformer':        [22,19,15,13,7],
  allotrope:                     [20,23,10,14,8],
  mflashkv:                      [21,21,14,10,8],
  msa2:                          [23,24,18,12,8],
  qwen4:                         [18,20,22,13,9],
  molmo3:                        [21,20,13,10,9],
  'forge-v2':                    [16,16,15,10,6],
  'ced-loop':                    [20,15, 5,10,6],
  'amazon-ergo':                 [17,19,18,12,9]
};
// 观察池转正的历史技术，不改写已经发布的周刊。使用 added 日期记录入榜时间。
const additions = [
  {
    "id": "perplexity-hydra",
    "title": "Hydra 多智能体协作研究的强化学习",
    "team": "Perplexity Frontier Research · Arnav Gudibande 等",
    "date": "2026-12-16",
    "added": "2026-12-28",
    "type": "后训练 · 开放权重",
    "score": 4,
    "summary": "让多个共享模型权重的智能体学习分工检索和核实证据，训练时同时计算工具成本与整队等待时间。",
    "why": "公开权重和运行框架让多智能体分工可以复测。现有外部评估主要针对单智能体，团队协作收益仍需独立验证。",
    "mechanism": "多个智能体各自搜索、阅读网页，通过共享消息板交流。奖励既考虑引用能否支持结论，也扣除工具费用和并行任务耗时。只惩罚费用可能鼓励慢慢串行完成，加入等待时间后，团队更有动力把可独立完成的问题分出去。",
    "evidence": "Hydra 1 Flash 在 12 月 16 日已上线，论文于 21 日提交。作者在总计约 420 亿训练输出 token 下对照，跨推理强度共享策略在 WANDR 平均得分为 56.3%，分别训练的专项策略为 45.6%。这个比较衡量训练预算的分配，不能直接解释成多智能体相对单智能体的增益。",
    "judgment": "适合可以拆成多条独立证据链的调研。评估时应把所有智能体的花费相加，并检查完成时间、重复检索和引用准确率。若各个子任务都依赖上一步，协调成本可能高于并行收益。",
    "sources": [
      [
        "Perplexity 上线日志",
        "https://docs.perplexity.ai/docs/resources/changelog"
      ],
      [
        "Hydra 论文",
        "https://arxiv.org/abs/2612.35149"
      ],
      [
        "模型权重",
        "https://huggingface.co/perplexity-ai/hydra-1-flash"
      ],
      [
        "运行框架",
        "https://github.com/perplexityai/hydra"
      ]
    ]
  }
];
