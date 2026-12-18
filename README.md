# 合肥工业大学学位论文 Word 模板

四份可直接编辑的 Word 起稿，覆盖本科、学术硕士、专业硕士和博士。根据合肥工业大学公开规范与示例独立制作，排版对照参考 [HFUTTUG/HFUT_Thesis](https://github.com/HFUTTUG/HFUT_Thesis)。本项目由社区维护，未经学校审定。

[下载全部 Word 文件](https://github.com/JackYStack/HFUT-Thesis-Word/releases/latest/download/HFUT-Thesis-Word.zip) · [校方资料与版本对照](SOURCES.md) · [LaTeX 原项目](https://github.com/HFUTTUG/HFUT_Thesis)

| 下载起稿 | 适用范围 | 需要核对的内容 |
|---|---|---|
| [本科 DOCX](https://raw.githubusercontent.com/JackYStack/HFUT-Thesis-Word/main/templates/bachelor.docx) | 毕业设计、毕业论文 | 专业和学院名称、正文页边距、致谢顺序 |
| [学术硕士 DOCX](https://raw.githubusercontent.com/JackYStack/HFUT-Thesis-Word/main/templates/academic.docx) | 学术学位硕士 | 学位类别称谓、学科专业、偶数页页眉 |
| [专业硕士 DOCX](https://raw.githubusercontent.com/JackYStack/HFUT-Thesis-Word/main/templates/professional.docx) | 专业学位硕士 | 专业类别或领域、校内外双导师 |
| [博士 DOCX](https://raw.githubusercontent.com/JackYStack/HFUT-Thesis-Word/main/templates/doctor.docx) | 博士学位论文 | 题名页、评议及评阅专家名单、答辩委员会名单 |

### 学术硕士版预览

| 封面 | 目录 | 正文与图表 |
|:---:|:---:|:---:|
| [![学硕封面](preview/cover.png)](preview/cover.png) | [![目录](preview/contents.png)](preview/contents.png) | [![正文](preview/body.png)](preview/body.png) |

## 在 Word 中使用

1. 下载对应 DOCX，另存为工作稿。用 Word 搜索“【”逐项替换占位内容。按学院当届要求换入正式封面、题名页、声明、授权书和签名页。
2. 正文套用“论文 正文”，章节用内置“标题 1”至“标题 3”。保留封面、前置、正文、文后之间的分节符，正文从第 1 页重新计数。
3. 图题在下，表题在上。复制示例可保留双语题注样式和三线表。示例章号和图表号为普通文本，增删时同步修改，或改用 Word 自动编号。图表清单、符号表和附录按需设置。
4. 在 Word 中右击目录，选择“更新域 → 更新整个目录”。导出 PDF 前核对页眉、页码、双面打印时的空白页和图表分页。

## 获取原始资料

[SOURCES.md](SOURCES.md) 列出了学校、学院和 LaTeX 作者的发布页。可按需单独下载，也可在项目目录运行以下命令，按 [来源清单](sources.json) 下载 11 份资料并校验 SHA-256。已有文件不会被覆盖。若网站修改文件或出现验证页，请从清单中的原发布页核对版本。

```bash
python fetch_sources.py
```

脚本只使用 Python 3 标准库，默认保存到 `originals/`，不会自动打开或解压文件。学校附件和 LaTeX 源码由各原发布方提供。使用 LaTeX 请前往 [HFUTTUG 发行页](https://github.com/HFUTTUG/HFUT_Thesis/releases)。

## 重新生成 Word 文件

仅修改 Word 内容时无需安装工具。开发者可在安装 Node.js 和 npm 后运行下列命令。生成器会覆盖 `templates/` 下的四个同名起稿，请把论文正文保存在其他目录。

```bash
npm ci
npm run build
python check_templates.py
```

[构建脚本](build.cjs) 从空白文档建立样式、页眉、页码和目录域，不读取个人论文。发布的四份起稿已在 Microsoft Word 中更新目录并导出 PDF 检查。
