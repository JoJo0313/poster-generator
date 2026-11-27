const backgroundInput = document.getElementById("background");
const canvas = document.getElementById("poster");
const ctx = canvas.getContext("2d");
const fontSizeInput = document.getElementById("fontSize");

const brandInput = document.getElementById("brand");
const categoryInput = document.getElementById("category");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const templateInput = document.getElementById("template");

const backgroundImage = new Image();

backgroundImage.onload = drawPoster;


function wrapText(text, maxWidth) {

    const lines = [];
    const paragraphs = text.split("\n");

    for (const paragraph of paragraphs) {

        let line = "";

        for (const char of paragraph) {

            const testLine = line + char;

            if (ctx.measureText(testLine).width > maxWidth && line !== "") {
                lines.push(line);
                line = char;
            } else {
                line = testLine;
            }
        }

        lines.push(line);
    }

    return lines;
}

function drawPoster() {

    // 获取输入框内容
    const brand = brandInput.value;
    const category = categoryInput.value;
    const title = titleInput.value;
    const content = contentInput.value;

    // 1. 绘制背景
    ctx.fillStyle = backgroundInput.value;
    backgroundInput.addEventListener("change", drawPoster);
    ctx.fillRect(0, 0, 1080, 1440);
    if (
    templateInput.value !== "" &&
    backgroundImage.complete &&
    backgroundImage.naturalWidth > 0
) {
    ctx.drawImage(backgroundImage, 0, 0, 1080, 1440);
}

    // 2. 绘制账号名称
    ctx.fillStyle = "#63352C";
    ctx.font = "bold 40px serif";
    ctx.textAlign = "left";
    ctx.fillText(brand, 80, 110);

    // 3. 绘制文章分类
    ctx.fillStyle = "#666666";
    ctx.font = "30px serif";
    ctx.textAlign = "right";
    ctx.fillText(category, 1000, 110);

    // 4. 绘制标题
    ctx.fillStyle = "#222222";
    ctx.font = "bold 60px serif";
    ctx.textAlign = "center";
    ctx.fillText(title, 540, 260);

    // 5. 绘制正文

// 5. 绘制正文
ctx.textAlign = "left";

let fontSize = Number(fontSizeInput.value);
fontSizeInput.addEventListener("input", drawPoster);
let lineHeight = fontSize * 1.6;

const maxWidth = 920;
const maxHeight = 840;

ctx.font = `${fontSize}px serif`;

let lines = wrapText(content, maxWidth);

// 自动缩小字号
while (lines.length * lineHeight > maxHeight && fontSize > 24) {

    fontSize--;

    lineHeight = fontSize * 1.6;

    ctx.font = `${fontSize}px serif`;

    lines = wrapText(content, maxWidth);
}

// 判断文章是否过长
if (lines.length * lineHeight > maxHeight) {

    ctx.fillStyle = "#A52A2A";
    ctx.fillText("文章太长，请适当删减内容。", 80, 400);

} else {

    let y = 400;

    for (const line of lines) {
        ctx.fillText(line, 80, y);
        y += lineHeight;
    }
}


    // 6. 绘制印章
    ctx.fillStyle = "#A52A2A";
    ctx.fillRect(900, 1260, 100, 100);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "35px serif";
    ctx.textAlign = "center";
    ctx.fillText("静心", 950, 1300);
    ctx.fillText("读书", 950, 1340);
}

// 监听输入框的变化
brandInput.addEventListener("input", drawPoster);
categoryInput.addEventListener("input", drawPoster);
titleInput.addEventListener("input", drawPoster);
contentInput.addEventListener("input", drawPoster);

// 初始化海报
drawPoster();


const downloadButton = document.getElementById("download");

downloadButton.addEventListener("click", function () {

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;

    link.download = "文字海报.png";

    link.click();

});

const inputs = [
    brandInput,
    categoryInput,
    titleInput,
    contentInput,
    backgroundInput,
    fontSizeInput
];

for (const input of inputs) {

    // 恢复之前保存的内容
    const savedValue = localStorage.getItem(input.id);

    if (savedValue !== null) {
        input.value = savedValue;
    }

    // 自动保存修改后的内容
    input.addEventListener("input", function () {

        localStorage.setItem(input.id, input.value);

    });
}

drawPoster();

templateInput.addEventListener("change", function () {

    if (templateInput.value === "") {
        drawPoster();
    } else {
        backgroundImage.src = templateInput.value;
    }

});
