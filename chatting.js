$(document).ready(function () {

    function getReply(text) {
        text = text.toLowerCase();

        if (text.includes("hello") || text.includes("hi"))
            return "Hello! 👋 How can I help you?";
        else if (text.includes("how are you"))
            return "I'm doing great 😊 What about you?";
        else if (text.includes("coding"))
            return "I can help with coding 💻 Which language?";
        else if (text.includes("html"))
            return "HTML builds structure of web pages 🧱";
        else if (text.includes("css"))
            return "CSS makes websites beautiful 🎨";
        else
            return "Interesting 🤔 Tell me more!";
    }

    function getTime() {
        let now = new Date();
        return now.getHours() + ":" + now.getMinutes();
    }

    function addMsg(text, type) {

        let row = type === "user" ? "user-row" : "bot-row";

        let avatarIcon = type === "user"
            ? '<i class="fa fa-user"></i>'
            : '<i class="fa fa-robot"></i>';

        let message = `
        <div class="row-msg ${row}">
            <div class="avatar">${avatarIcon}</div>
            <div class="text">
                ${text}
                <div class="time">${getTime()}</div>
            </div>
        </div>
        `;

        $("#chatBox").append(message);
        $("#chatBox").scrollTop($("#chatBox")[0].scrollHeight);
    }

    function botReply(userText) {
        $("#typing").show();

        setTimeout(() => {
            $("#typing").hide();
            addMsg(getReply(userText), "bot");
        }, 1000);
    }

    function sendMessage() {
        let text = $("#msg").val().trim();
        if (text === "") return;

        $("#welcome").hide();

        addMsg(text, "user");
        $("#msg").val("");
        $("#send").prop("disabled", true);

        botReply(text);
    }

    $("#msg").on("input", function () {
        $("#send").prop("disabled", $(this).val().trim() === "");

        this.style.height = "auto";
        this.style.height = this.scrollHeight + "px";
    });

    $("#send").click(sendMessage);

    $("#msg").keypress(function (e) {
        if (e.which === 13 && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    $(".suggestion").click(function () {
        $("#msg").val($(this).text());
        sendMessage();
    });

    $("#newChat").click(function () {
        $("#chatBox").html("");
        $("#welcome").show();

        addMsg("New chat started! 👋 How can I assist you today?", "bot");
    });

});