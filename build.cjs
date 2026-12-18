// Generate clean working files from document styles. No input thesis is read.
const fs = require("node:fs/promises");
const path = require("node:path");
const {
    Document, Packer, Paragraph, TextRun, Header, Footer, PageNumber,
    TableOfContents, SimpleField, Table, TableRow, TableCell,
    AlignmentType: A, BorderStyle, WidthType, LineRuleType, NumberFormat,
    convertMillimetersToTwip: mm,
} = require("docx");

const degrees = {
    bachelor: ["本科毕业设计（论文）", "UNDERGRADUATE THESIS"],
    academic: ["学术硕士学位论文", "MASTER’S DISSERTATION"],
    professional: ["专业硕士学位论文", "MASTER’S DISSERTATION"],
    doctor: ["博士学位论文", "DOCTORAL DISSERTATION"],
};

const font = (eastAsia = "宋体") => ({
    ascii: "Times New Roman", hAnsi: "Times New Roman", eastAsia, cs: "Times New Roman",
});
const run = (size, face = "宋体", bold = false) =>
    ({ font: font(face), size: size * 2, bold, color: "000000" });
const space = (before = 0, after = 0) =>
    ({ before, after, line: 240, lineRule: LineRuleType.AUTO });
const fixed = pt => ({ ...space(), line: pt * 20, lineRule: LineRuleType.EXACT });
const para = (text, style, options = {}) => new Paragraph({ text, style, ...options });
const centered = (text, size, before = 0, after = 0, face = "宋体", bold = false) =>
    new Paragraph({ alignment: A.CENTER, spacing: space(before, after),
        children: [new TextRun({ text, ...run(size, face, bold) })] });
const title = (text, next = true) => para(text, "FrontTitle", { pageBreakBefore: next });
const content = text => para(text, "ThesisBody");
const style = (id, name, r, paragraph, next = "ThesisBody") =>
    ({ id, name, basedOn: "Normal", next, quickFormat: true, run: r, paragraph });

function styles(undergrad) {
    const spacing = fixed(undergrad ? 22 : 20);
    const heading = (level, chars) => ({
        run: chars, next: "ThesisBody",
        paragraph: {
            outlineLevel: level - 1, keepNext: true, keepLines: true,
            alignment: level === 1 ? A.CENTER : A.LEFT,
            spacing: level === 1 ? space(320, 320) : space(120, 120),
        },
    });
    const caption = { alignment: A.CENTER, spacing: space(100, 100), keepLines: true };
    return {
        default: {
            document: { run: run(12), paragraph: { spacing } },
            heading1: heading(1, run(16, "黑体", true)),
            heading2: heading(2, run(12, "黑体")),
            heading3: heading(3, run(12, "宋体", true)),
        },
        paragraphStyles: [
            style("ThesisBody", "论文 正文", run(12), {
                alignment: A.LEFT, indent: { firstLine: 480 }, spacing, widowControl: true,
            }),
            style("FrontTitle", "前置页标题", run(18, "宋体", true), {
                alignment: A.CENTER, spacing: space(180, 450), keepNext: true,
            }),
            style("FigureTitle", "图表标题", run(10.5), { ...caption, keepNext: true }, "CaptionEN"),
            style("TableTitle", "表标题", run(10.5), { ...caption, keepNext: true }, "CaptionEN"),
            style("CaptionEN", "图表英文", run(10.5), caption),
            style("Formula", "公式", run(12), { alignment: A.CENTER, spacing: space(120, 120) }),
            style("PageLabel", "页眉页码", run(10.5), { alignment: A.CENTER, spacing: space() }),
            style("References", "参考文献条目", run(10.5), {
                indent: { left: 525, hanging: 525 }, spacing: fixed(20),
            }, "References"),
        ],
    };
}

function pagePart(part, entries, line = false) {
    return new part({ children: [new Paragraph({
        style: "PageLabel", alignment: A.CENTER, spacing: space(),
        border: line ? { bottom: { style: BorderStyle.SINGLE, size: 4, space: 4 } } : undefined,
        children: entries,
    })] });
}

function section(kind, degree, children) {
    const ug = degree === "bachelor";
    const main = kind === "main";
    const numbered = kind !== "cover";
    const underBody = ug && (main || kind === "end");
    const [v, h] = underBody ? [30, 28] : [25.4, 30];
    const page = {
        size: { width: mm(210), height: mm(297) },
        margin: { left: mm(h), right: mm(h), top: mm(v), bottom: mm(v),
                  header: mm(15), footer: mm(15), gutter: 0 },
    };
    if (numbered) page.pageNumbers = {
        start: kind === "end" ? undefined : 1,
        formatType: kind === "front" ? NumberFormat.UPPER_ROMAN : NumberFormat.DECIMAL,
    };
    const text = s => new TextRun({ text: s, ...run(10.5) });
    const degreeHeader = {
        bachelor: "合肥工业大学毕业设计（论文）",
        academic: "合肥工业大学硕士学位论文",
        professional: "合肥工业大学专业硕士研究生学位论文",
        doctor: "合肥工业大学博士研究生学位论文",
    }[degree];
    const header = even => {
        const active = main || underBody;
        const entry = !active ? [] : ug || even ? [text(degreeHeader)] :
            [new SimpleField("STYLEREF 1", "第一章 绪论")];
        return pagePart(Header, entry, active);
    };
    const footer = () => pagePart(Footer, numbered ?
        [new TextRun({ ...run(10.5), children: [PageNumber.CURRENT] })] : []);
    return { properties: { page }, headers: { default: header(false), even: header(true) },
        footers: { default: footer(), even: footer() }, children };
}

const noLine = { style: BorderStyle.NIL, size: 0 };
const line = size => ({ style: BorderStyle.SINGLE, size, color: "000000" });
const borders = { top: noLine, bottom: noLine, left: noLine, right: noLine,
    insideHorizontal: noLine, insideVertical: noLine };

function cover(degree) {
    const [cn, en] = degrees[degree];
    const ug = degree === "bachelor";
    const prof = degree === "professional";
    const phd = degree === "doctor";
    const rows = [
        ...(ug ? [["类型", "设计或论文"]] : []),
        [ug ? "专业名称" : prof ? "专业类别" : "学科专业", prof ? "专业学位类别或领域" : "专业全称"],
        ["作者姓名", "姓名"], ["学号", "学号"], [prof ? "校内导师" : "指导教师", "姓名及职称"],
        ...(prof ? [["校外导师", "姓名及职称"]] : []),
        ["培养单位", "学院全称"], ["完成时间", "年　月"],
    ];
    const result = [
        centered("合 肥 工 业 大 学", 25, 580, 70, "黑体", true),
        centered("Hefei University of Technology", 14, 0, 680),
        centered(cn, 24, 0, 90, "黑体", true), centered(en, 13, 0, 850),
        centered("【论文中文题目】", 20, 0, 150, "宋体", true),
        centered("【English Title】", 15, 0, 680),
        new Table({
            alignment: A.CENTER, width: { size: 6900, type: WidthType.DXA },
            columnWidths: [2150, 4750], borders,
            rows: rows.map(([key, value]) => new TableRow({ children: [
                new TableCell({ width: { size: 2150, type: WidthType.DXA },
                    children: [centered(key, 14, 120, 120, "宋体", true)] }),
                new TableCell({ width: { size: 4750, type: WidthType.DXA },
                    borders: { bottom: line(4) }, children: [centered("【" + value + "】", 14, 120, 120)] }),
            ] })),
        }),
    ];
    if (phd) result.push(title("博士学位论文题名页"),
        content("【按博士示例换入题名页，填写申请学位、培养单位、提交和答辩日期、委员会主席、评阅人等信息。】"));
    result.push(title("合 肥 工 业 大 学"), centered(cn, 20, 200, 680, "黑体", true),
        centered("【论文中文题目】", 21, 0, 760, "宋体", true),
        centered("【姓名】", 16, 0, 360),
        centered(prof ? "校内导师　【姓名及职称】" : "指导教师　【姓名及职称】", 14, 0, 240),
        ...(prof ? [centered("校外导师　【姓名及职称】", 14, 0, 240)] : []),
        centered(ug ? "【学院名称与专业全称】" : "【学科或专业名称】　【研究方向】", 14, 0, 600),
        centered("【年　月】", 14));
    if (ug) return result;
    result.push(title("Hefei University of Technology"),
        centered(en, 15, 220, 900), centered("【English Title】", 20, 0, 860, "宋体", true),
        centered("By", 14, 0, 120), centered("【Author】", 16, 0, 1000),
        centered("Hefei, Anhui, China", 14, 0, 120), centered("【Month, Year】", 14));
    if (phd) result.push(title("评议、评阅与答辩委员会名单"),
        content("【按博士示例分别插入同行评议专家、同行评阅专家和答辩委员会名单。】"));
    result.push(title("签名页、声明与授权书"),
        content("【依次换入学校要求的答辩委员签名页、独创性声明和版权使用授权书。保留正式原文及签名位置。】"));
    return result;
}

function front(ug) {
    return [
        ...(!ug ? [title("致　谢", false), content("【填写致谢内容。】")] : []),
        title("摘　要", !ug),
        content("【概述研究目的、方法、主要结果和结论。】"),
        para("关键词　【关键词一】　【关键词二】　【关键词三】", "Normal", { spacing: space(300) }),
        title("ABSTRACT"), para("【English abstract】", "ThesisBody", { indent: { firstLine: 240 } }),
        para("Keywords　【keyword 1】, 【keyword 2】, 【keyword 3】", "Normal", { spacing: space(300) }),
        title("目　录"),
        new TableOfContents("目录", { headingStyleRange: "1-3", hyperlink: true }),
        ...(ug ? [title("主要符号说明"), content("【按需列明符号、含义和单位。无此项时删除本页。】")] : []),
    ];
}

function exampleTable() {
    const rows = [["指标", "单位", "取值"], ["【指标一】", "【单位】", "【数值】"],
        ["【指标二】", "【单位】", "【数值】"]];
    return new Table({
        width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3000, 2500, 3000],
        borders: { ...borders, top: line(10), bottom: line(10) },
        rows: rows.map((row, i) => new TableRow({
            tableHeader: i === 0, cantSplit: true,
            children: row.map(s => new TableCell({
                borders: i === 0 ? { bottom: line(5) } : {},
                children: [centered(s, 10.5, 60, 60)],
            })),
        })),
    });
}

function build(degree) {
    const ug = degree === "bachelor";
    const main = [
        para("第一章 绪论", "Heading1"),
        para("1.1 研究背景与意义", "Heading2"),
        content("【说明研究对象和需要解决的问题。】"),
        para("1.2 国内外研究现状", "Heading2"),
        para("1.2.1 【研究方向】", "Heading3"),
        content("【概括已有研究，指出尚待解决的问题。】"),
        para("1.3 研究内容与方法", "Heading2"),
        content("【概括研究内容，替换以下图表和题注。】"),
        centered("【在此插入图片】", 12, 420, 420),
        para("图1.1　【图名】", "FigureTitle"),
        para("Fig 1.1　【Figure caption】", "CaptionEN"),
        para("表1.1　【表名】", "TableTitle", { spacing: space(330, 100) }),
        para("Tab 1.1　【Table caption】", "CaptionEN", { keepNext: true }),
        exampleTable(),
        para("第二章 【章名】", "Heading1", { pageBreakBefore: true }),
        para("2.1 【节名】", "Heading2"), content("【正文】"),
    ];
    const end = [
        para("参考文献", "Heading1"),
        para("[1]　【作者】. 【题名】[J]. 【刊名】, 【年】, 【卷】(【期】): 【页码】.", "References"),
        ...(ug ? [para("致谢", "Heading1", { pageBreakBefore: true }), content("【致谢正文】")] : []),
        para("附录 A　【附录名称】", "Heading1", { pageBreakBefore: true }),
        content("【无附录时删除本页。】"),
        ...(!ug ? [para("攻读学位期间的学术活动及成果清单", "Heading1", { pageBreakBefore: true }),
            content("【按学校和学院要求填写。】")] : []),
    ];
    return new Document({
        title: "合肥工业大学" + degrees[degree][0] + " · Word 起稿",
        creator: "HFUT-Thesis-Word", description: "非官方起稿。定稿时核对校方原件和所在学院要求。",
        features: { updateFields: true }, evenAndOddHeaderAndFooters: true,
        styles: styles(ug),
        sections: [section("cover", degree, cover(degree)), section("front", degree, front(ug)),
            section("main", degree, main), section("end", degree, end)],
    });
}

async function generate() {
    const folder = path.join(__dirname, "templates");
    await fs.mkdir(folder, { recursive: true });
    for (const degree of Object.keys(degrees)) {
        const bytes = await Packer.toBuffer(build(degree));
        await fs.writeFile(path.join(folder, degree + ".docx"), bytes);
    }
}
generate().catch(error => { console.error(error); process.exitCode = 1; });
