
const canvas = document.getElementById("poster");
const ctx = canvas.getContext("2d");

const backgroundInput = document.getElementById("background");
const fontSizeInput = document.getElementById("fontSize");
const brandInput = document.getElementById("brand");
const categoryInput = document.getElementById("category");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const templateInput = document.getElementById("template");
const downloadButton = document.getElementById("download");

const backgroundImage = new Image();

backgroundImage.onload = function () {
    console.log("背景图片加载成功");
    drawPoster();
};

backgroundImage.onerror = function () {
    console.error("图片加载失败:", backgroundImage.src);
    alert("背景图片加载失败，请检查图片路径");
    drawPoster();
};


// 加载背景模板
function loadTemplate() {

    if (templateInput.value === "") {
        drawPoster();
    } else {
        backgroundImage.src = templateInput.value;
        console.log("图片路径:", backgroundImage.src);
        drawPoster();
    }
}


// 自动换行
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


// 绘制海报
function drawPoster() {

    const brand = brandInput.value;
    const category = categoryInput.value;
    const title = titleInput.value;
    const content = contentInput.value;

    // 1. 绘制纯色背景
    ctx.fillStyle = backgroundInput.value;
    ctx.fillRect(0, 0, 1080, 1440);

    // 绘制背景图片
    if (
        templateInput.value !== "" &&
        backgroundImage.complete &&
        backgroundImage.naturalWidth > 0
    ) {
        ctx.drawImage(backgroundImage, 0, 0, 1080, 1440);
    }

    // 2. 账号名称
    ctx.fillStyle = "#63352C";
    ctx.font = "bold 40px serif";
    ctx.textAlign = "left";
    ctx.fillText(brand, 80, 110);

    // 3. 文章分类
    ctx.fillStyle = "#666666";
    ctx.font = "30px serif";
    ctx.textAlign = "right";
    ctx.fillText(category, 1000, 110);

    // 4. 文章标题
    ctx.fillStyle = "#222222";
    ctx.font = "bold 60px serif";
    ctx.textAlign = "center";
    ctx.fillText(title, 540, 260, 920);

    // 5. 文章正文
    ctx.textAlign = "left";

    let fontSize = Number(fontSizeInput.value);
    let lineHeight = fontSize * 1.6;

    const maxWidth = 920;
    const maxHeight = 840;

    ctx.font = `${fontSize}px serif`;

    let lines = wrapText(content, maxWidth);

    // 自动缩小字号
    while (
        lines.length * lineHeight > maxHeight &&
        fontSize > 24
    ) {
        fontSize--;
        lineHeight = fontSize * 1.6;
        ctx.font = `${fontSize}px serif`;
        lines = wrapText(content, maxWidth);
    }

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


// 事件监听器
brandInput.addEventListener("input", drawPoster);
categoryInput.addEventListener("input", drawPoster);
titleInput.addEventListener("input", drawPoster);
contentInput.addEventListener("input", drawPoster);
backgroundInput.addEventListener("change", drawPoster);
fontSizeInput.addEventListener("input", drawPoster);
templateInput.addEventListener("change", loadTemplate);


// 下载图片
downloadButton.addEventListener("click", function () {

    if (
        templateInput.value !== "" &&
        (!backgroundImage.complete ||
         backgroundImage.naturalWidth === 0)
    ) {
        alert("背景图片尚未加载成功");
        return;
    }

    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");

    link.href = image;
    link.download = (titleInput.value || "文字海报") + ".png";

    link.click();
});


// 自动保存
const inputs = [
    brandInput,
    categoryInput,
    titleInput,
    contentInput,
    backgroundInput,
    fontSizeInput,
    templateInput
];

for (const input of inputs) {

    const savedValue = localStorage.getItem(input.id);

    if (savedValue !== null) {
        input.value = savedValue;
    }

    const eventType = input.tagName === "SELECT"
        ? "change"
        : "input";

    input.addEventListener(eventType, function () {
        localStorage.setItem(input.id, input.value);
    });
}


// 初始化海报
drawPoster();
loadTemplate();
