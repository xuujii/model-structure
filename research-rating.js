// 首次收录的编辑评分。各维度是直接计入百分制的分值，不能用复评覆盖。
const firstRatings = {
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
const additions = [];
