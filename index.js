// -----------------------------
// TASK 1 — CssRule
// -----------------------------

function CssRule(selector) {
    this.selector = selector;
    this.styles = {};
}

CssRule.prototype.addStyle = function(property, value) {
    this.styles[property] = value;
};

CssRule.prototype.deleteStyle = function(property) {
    if (this.styles.hasOwnProperty(property)) {
        delete this.styles[property];
    }
};

CssRule.prototype.getCssText = function() {
    var text = this.selector + " {\n";
    for (var key in this.styles) {
        text += "  " + key + ": " + this.styles[key] + ";\n";
    }
    text += "}";
    return text;
};

// Пример использования
var css = new CssRule("h1");
css.addStyle("color", "blue");
css.addStyle("font-size", "24px");
css.addStyle("font-weight", "bold");
css.deleteStyle("font-size");

var styleString1 = "color: darkgreen; font-size: 16px;";
var text1 = "Task 1: Пример сгенерированного CSS:";
document.write(`<p style="${styleString1}">${text1}</p>`);
document.write(`<pre>${css.getCssText()}</pre>`);


// -----------------------------
// TASK 2 — HtmlTag
// -----------------------------

function HtmlTag(tagName, isSelfClosing, textContent) {
    this.tagName = tagName;
    this.isSelfClosing = isSelfClosing || false;
    this.textContent = textContent || "";
    this.attributes = [];
    this.styles = {};
    this.children = [];
}

HtmlTag.prototype.addAttribute = function(name, value) {
    this.attributes.push({ name: name, value: value });
};

HtmlTag.prototype.addStyle = function(property, value) {
    this.styles[property] = value;
};

HtmlTag.prototype.addChild = function(child) {
    this.children.push(child);
};

HtmlTag.prototype.getStyleText = function() {
    var result = "";
    for (var key in this.styles) {
        result += key + ":" + this.styles[key] + "; ";
    }
    return result.trim();
};

HtmlTag.prototype.getHtmlText = function() {
    var attrText = "";
    for (var i = 0; i < this.attributes.length; i++) {
        var a = this.attributes[i];
        attrText += " " + a.name + "=\"" + a.value + "\"";
    }

    var styleText = this.getStyleText();
    if (styleText.length > 0) {
        attrText += " style=\"" + styleText + "\"";
    }

    if (this.isSelfClosing) {
        return "<" + this.tagName + attrText + " />";
    }

    var inner = this.textContent;
    for (var j = 0; j < this.children.length; j++) {
        inner += this.children[j].getHtmlText();
    }

    return "<" + this.tagName + attrText + ">" + inner + "</" + this.tagName + ">";
};

// Пример карточки
var card = new HtmlTag("div");
card.addStyle("border", "1px solid #888");
card.addStyle("padding", "10px");
card.addStyle("width", "250px");
card.addStyle("border-radius", "6px");
card.addStyle("background", "#f5f5f5");
card.addStyle("font-family", "Arial");

var title = new HtmlTag("h3", false, "User Card");
title.addStyle("color", "#0044cc");
title.addStyle("text-align", "center");
card.addChild(title);

var img = new HtmlTag("img", true);
img.addAttribute("src", "https://via.placeholder.com/100");
img.addAttribute("alt", "Avatar");
img.addStyle("display", "block");
img.addStyle("margin", "0 auto");
img.addStyle("border-radius", "50%");
card.addChild(img);

var desc = new HtmlTag("p", false, "Имя: Алексей, возраст: 29");
desc.addStyle("text-align", "center");
card.addChild(desc);

var btn = new HtmlTag("button", false, "Добавить в друзья");
btn.addStyle("display", "block");
btn.addStyle("margin", "8px auto");
btn.addStyle("padding", "6px 10px");
btn.addStyle("background-color", "#cce5ff");
btn.addStyle("border", "none");
btn.addStyle("border-radius", "4px");
btn.addStyle("cursor", "pointer");
card.addChild(btn);

var styleString2 = "color: darkred; font-size: 16px;";
var text2 = "Task 2: Сгенерированный HTML:";
document.write(`<p style="${styleString2}">${text2}</p>`);
document.write(card.getHtmlText());


// -----------------------------
// TASK 3 — SimpleDate
// -----------------------------

function SimpleDate(year, month, day) {
    if (arguments.length === 0) {
        this.date = new Date();
    } else {
        this.date = new Date(year, month, day);
    }
}

SimpleDate.prototype.getDate = function() {
    return this.date.getDate();
};

SimpleDate.prototype.getMonth = function() {
    return this.date.getMonth();
};

SimpleDate.prototype.getFullYear = function() {
    return this.date.getFullYear();
};

SimpleDate.prototype.getReadableDate = function() {
    var months = [
        "января", "февраля", "марта", "апреля", "мая", "июня",
        "июля", "августа", "сентября", "октября", "ноября", "декабря"
    ];
    var d = this.getDate();
    var m = months[this.getMonth()];
    return d + " " + m;
};

SimpleDate.prototype.isFutureDate = function() {
    var now = new Date();
    return this.date.getTime() > now.getTime();
};

SimpleDate.prototype.isLeapYear = function() {
    var y = this.getFullYear();
    if (y % 4 !== 0) return false;
    if (y % 100 === 0 && y % 400 !== 0) return false;
    return true;
};

// Примеры
var today = new SimpleDate();
var nextYear = new SimpleDate(2026, 5, 12);
var old = new SimpleDate(1995, 10, 5);

var styleString3 = "color: darkblue; font-size: 16px;";
var text3 = "Task 3: Проверка SimpleDate:";
document.write(`<p style="${styleString3}">${text3}</p>`);

document.write(`<p>Сегодня: ${today.getReadableDate()}</p>`);
document.write(`<p>Сегодняшняя дата — будущая? ${today.isFutureDate()}</p>`);
document.write(`<p>${nextYear.getReadableDate()} — високосный год? ${nextYear.isLeapYear()}</p>`);
document.write(`<p>${old.getReadableDate()} — это будущее? ${old.isFutureDate()}</p>`);
