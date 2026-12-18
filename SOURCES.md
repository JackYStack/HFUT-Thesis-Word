# 资料来源与排版选择

核对日期为 2026 年 12 月 18 日。校方文件用于确定格式，Word 示例用于观察分节和样式，LaTeX 源码用于比较实现。请结合本届通知和所在学院的明确要求使用。

## 研究生

- [合肥工业大学学位管理办公室 · 研究生学位论文写作规范](https://xwgl.hfut.edu.cn/info/1006/1017.htm) 于 2023 年 10 月 9 日列出规范、博士、学术硕士和专业硕士四份附件。该日期是网页发布时间。
- [汽车与交通工程学院 · 关于执行《合肥工业大学研究生学位论文写作规范》的通知](https://qjxy.hfut.edu.cn/info/1092/1489.htm) 提供实际核对的四份文件，文号为合工大政发〔2014〕2号。学位办下载页有验证码，两个渠道的文件未作逐字节比对。
- [党委学生工作部 · 写作规范全文](https://xgb.hfut.edu.cn/info/1042/9964.htm) 可在线核对第 2 节的编排顺序、第 3.1.2 至 3.1.4 节的字体、版心和行距，以及第 3.2.2 节的正文、图表和文献要求。
- [学位办 · 2026 届全日制硕士生盲审与集中答辩通知](https://xwgl.hfut.edu.cn/info/1003/1543.htm) 仍引用上述文号，并要求专硕按双导师填写。另见[学位办文档下载](https://xwgl.hfut.edu.cn/wdxz.htm)中的当期声明等表单。

| 校内公开原件 | 内容 |
|---|---|
| [共同规范 DOC](https://qjxy.hfut.edu.cn/__local/C/18/94/FB8EBA0D10DBBEF55918A976A72_C39B1870_19400.doc?e=.doc) | 正文排版、结构、参考文献和装订 |
| [学硕 RAR](https://qjxy.hfut.edu.cn/__local/4/73/87/DEFD15C3C8347B2E841EB02EBF7_B57CA935_18EC9.rar?e=.rar) | 前置部分和正文，两个 DOC |
| [专硕 RAR](https://qjxy.hfut.edu.cn/__local/1/CF/F5/09A62ABBAA426134DA4BB5E2B8D_652346F0_19062.rar?e=.rar) | 前置部分和正文，两个 DOC |
| [博士 RAR](https://qjxy.hfut.edu.cn/__local/3/60/B5/51497EC92B147EB0522CCB88AD8_A1C9C2E1_1B56B.rar?e=.rar) | 前置部分和正文，两个 DOC |

**学硕称谓及页眉有出入。** 学位办将附件称为“学术硕士”，压缩包内文件及内封沿用“学历硕士”。其正文示例第 2 节启用了奇偶页不同，偶数页写着“专业硕士”。本项目用“学术硕士”标识起稿，学硕偶数页采用“合肥工业大学硕士学位论文”，最终称谓请按本学院当届要求核定。

## 本科

[数学学院 2021 年公开的实施细则](https://maths.hfut.edu.cn/info/1065/4439.htm) 提供[附件五写作规范示例 DOC](https://maths.hfut.edu.cn/fj/555.doc)和[附件十三封面 DOCX](https://maths.hfut.edu.cn/fj/1313.docx)。[宣城校区公开的实施细则 PDF](https://xcjwb.hfut.edu.cn/_upload/article/files/9c/c6/519e066b447b8e5d4b1531caacb2/1b514417-001b-492d-968d-6c2ea048b9f3.pdf) 第 6.5 节把致谢放在参考文献前，数学学院示例把致谢放在其后。本科起稿采用后者。

另有[软件学院 2025 年本科写作规范](https://rjxy.hfut.edu.cn/info/1039/3447.htm)，下载需要验证码。该 DOCX 未纳入本次比对，不能据此推断各学院使用同一版本。

## LaTeX 对照及致谢

感谢 **HFUT TeX Users Group** 维护 [HFUTTUG/HFUT_Thesis](https://github.com/HFUTTUG/HFUT_Thesis)。本项目核对了 [v1.0.4](https://github.com/HFUTTUG/HFUT_Thesis/releases/tag/v1.0.4)、[2026 年 5 月 22 日的主分支快照](https://github.com/HFUTTUG/HFUT_Thesis/commit/41ee328def4bf8ee34503cb90ad92e3b17b06c5d) 以及 [CTAN 的说明与示例](https://ctan.org/pkg/hfutthesis)。对照范围包括学位分支、页面设置、致谢位置和页眉。LaTeX 项目使用 [LPPL 1.3c](https://github.com/HFUTTUG/HFUT_Thesis/blob/master/LICENSE)。此处的 Word 文件由 [docx](https://github.com/dolanmiu/docx) 独立生成，未移植上游代码或校徽素材。

| 项目 | 本科 Word 示例 | 硕博规范与 Word 示例 | HFUT_Thesis v1.0.4 |
|---|---|---|---|
| 正文页边距 | 上下 3 cm、左右 2.8 cm | 上下 2.54 cm、左右 3 cm | 默认上下 2.54 cm、左右 3 cm |
| 字号和行距 | 小四，固定 22 磅 | 小四，固定 20 磅 | 本科 12/22 bp，硕博 12/20 bp |
| 致谢 | 数学学院示例在参考文献后 | 中文摘要前 | 默认本科顺序，研究生需调整主文件 |
| 页眉 | 正文固定校名与毕业设计（论文） | 正文分奇偶页，三套示例自参考文献起无页眉 | 按学位类别生成，研究生文后撤去页眉 |

本科 Word 的数值取自实际正文分节，未推定为全校强制要求。2026 年 LaTeX 快照调整了本科页眉、学院字段、页码和目录缩进。LaTeX 比较来自源码与发布者的示例 PDF，未重新编译。

## 收录边界

学校原件、第三方源码与示例 PDF 通过原始发布地址提供。[来源清单](sources.json) 记录了这 11 份文件的网址、发布页和 SHA-256。校方正式封面、声明、签字页与授权文字应从相应发布方取得，本文档中的项目选择不代表校方新增要求。
