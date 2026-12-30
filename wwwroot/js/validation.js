window.onload = start;

function start() {
    var thisYear = new Date().getFullYear();
    for (var i = thisYear - 10; i >= thisYear - 122; i--) {
        addOption("year", i);
    }
    for (var i = 1; i <= 12; i++) {
        addOption("month", i);
    }
    var prefs = ["050", "052", "053", "054", "055", "058", "059"];
    for (var i = 0; i < prefs.length; i++) {
        addOption("mPhonePref", prefs[i]);
    }

    document.getElementById("year").value = thisYear - 20;
    document.getElementById("month").value = 3;
    document.getElementById("mPhonePref").value = "052";
    fillDays();
}

function addOption(id, value) {
    document.getElementById(id).add(new Option(value));
}

function fillDays() {
    var day = document.getElementById("day");
    var month = document.getElementById("month").value;
    var year = document.getElementById("year").value;
    var oldDay = day.value;
    var days = 31;

    if (month == 4 || month == 6 || month == 9 || month == 11) {
        days = 30;
    }
    if (month == 2) {
        if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
            days = 29;
        }
        else {
            days = 28;
        }
    }

    day.length = 0;
    for (var i = 1; i <= days; i++) {
        addOption("day", i);
    }
    if (oldDay != "" && oldDay <= days) {
        day.value = oldDay;
    }
}

function showPassword() {
    var pass = document.getElementById("uPass");
    if (document.getElementById("showPass").checked) {
        pass.type = "text";
    }
    else {
        pass.type = "password";
    }
}

// shows the message under the field, an empty message means it is OK
function showError(id, msg) {
    document.getElementById(id + "_error").innerHTML = msg;
    return msg == "";
}

function notEmpty(id, msg) {
    if (document.getElementById(id).value != "") {
        msg = "";
    }
    return showError(id, msg);
}

function fNameOK() {
    return notEmpty("fName", "חסר שם פרטי!");
}

function lNameOK() {
    return notEmpty("lName", "חסר שם משפחה!");
}

function uEmailOK() {
    return notEmpty("uEmail", "חסר אימייל!");
}

function uPassOK() {
    var pass = document.getElementById("uPass").value;
    if (pass.length < 6) {
        return showError("uPass", "סיסמא חייבת להכיל לפחות 6 תווים!");
    }
    for (var i = 0; i < pass.length; i++) {
        var c = pass[i];
        if (!(c >= "a" && c <= "z") && !(c >= "A" && c <= "Z") && !(c >= "0" && c <= "9")) {
            return showError("uPass", "סיסמא חייבת להכיל אותיות באנגלית וספרות בלבד!");
        }
    }
    return showError("uPass", "");
}

function confirmPassOK() {
    var pass = document.getElementById("uPass").value;
    var confirmPass = document.getElementById("confirmPassword").value;
    if (confirmPass == "" || confirmPass != pass) {
        return showError("confirmPassword", "הסיסמאות לא תואמות!");
    }
    return showError("confirmPassword", "");
}

function uMobileOK() {
    var phone = document.getElementById("uMobile").value;
    if (phone.length != 7 || phone.includes(".") || phone.includes("-") || phone.includes("e")) {
        return showError("uMobile", "מספר טלפון חייב להכיל 7 ספרות!");
    }
    return showError("uMobile", "");
}

function termsOK() {
    if (!document.getElementById("terms").checked) {
        return showError("terms", "חובה לאשר את תנאי השימוש!");
    }
    return showError("terms", "");
}

function validate() {
    // call every check so all the errors show at once
    var a = fNameOK();
    var b = lNameOK();
    var c = uEmailOK();
    var d = uPassOK();
    var e = confirmPassOK();
    var f = uMobileOK();
    var g = termsOK();
    return a && b && c && d && e && f && g;
}
