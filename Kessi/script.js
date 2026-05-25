function checkPasscode() {
    const inputField = document.getElementById("passcode-input");
    const errorMsg = document.getElementById("error-msg");
    const cleanValue = inputField.value.replace(/[\s./-]/g, ""); 

    if (cleanValue === "130526") {
        document.getElementById("login-screen").style.display = "none";
        document.getElementById("main-screen").style.display = "flex";
        startTypewriter();
    } else {
        errorMsg.innerText = "არასწორია 💔 სცადე თავიდან";
        inputField.value = ""; inputField.focus();
    }
}
document.getElementById("passcode-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") { event.preventDefault(); checkPasscode(); }
});

function switchTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active-tab'));
    document.getElementById(tabId).classList.add('active-tab');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
}

// შენი წერილი აქ უნდა ჩაწერო
const loveText = "კესო... მინდა რომ კიდევ ერთხელ შეგახსენო, თუ რას ნიშნავ ჩემთვის და აღვწერო როგორი საუკეთესო ხარ.  რაც გაგიცანი ყოველი წამი განსაკუთრებულია და არ ვიცი როგორ ახერხებ ამას. შენი ხმა რომ მესმის თავისით მეღიმება მიყვარს და თან სულ მენატრება.  ყველაზე ლამაზი და საოცარი ხარ. იმდენად მიყვარხარ რომ ეგ სიყვარული მავსებს. მთელი ჩემი გული შენ დაიკავე :) მადლობა ყველა დღისთვის. მადლობა რომ ესეთი კარგი ხარ. ყველანაირად ვეცდები რომ ცოტათი მოგიახლოვდე იდეალურობაში და ჩემგანაც იგივე დაინახო.   მიყვარხარ და მეყვარები სულ, ცხოვრების ბოლომდე 🤍";
let index = 0; const typingSpeed = 70; let isTyping = false;

function startTypewriter() {
    if (!isTyping) { isTyping = true; typeWriterEffect(); }
}
function typeWriterEffect() {
    if (index < loveText.length) {
        document.getElementById("text-container").innerHTML += loveText.charAt(index);
        index++; setTimeout(typeWriterEffect, typingSpeed);
    }
}

// ლოგიკა ლირიკების სინქრონიზაციისთვის
let lyricsStarted = false;

function toggleMusic() {
    const audio = document.getElementById("bg-music");
    const btn = document.getElementById("start-btn");
    
    if (audio.paused) { 
        audio.play(); 
        btn.innerText = "⏸ მუსიკის გაჩერება"; 
        
        // თუ ტექსტის გამოჩენა ჯერ არ დაწყებულა, იწყებს ახლა
        if (!lyricsStarted) {
            startLyricsAnimation();
            lyricsStarted = true;
        }
    } else { 
        audio.pause(); 
        btn.innerText = "🎵 მუსიკის ჩართვა"; 
    }
}

function startLyricsAnimation() {
    const lines = document.querySelectorAll('.lyric-line');
    const box = document.getElementById('lyrics-box');
    
    lines.forEach((line, i) => {
        // ყოველ ხაზს შორის 4 წამიანი შუალედი (Ain't No Sunshine-ის რიტმისთვის)
        setTimeout(() => {
            line.classList.add('visible');
            
            // ავტომატური ჩასქროლვა, რომ მომხმარებელს ხელით არ მოუწიოს ჩამოწევა
            box.scrollTo({
                top: line.offsetTop - box.offsetTop - 40,
                behavior: 'smooth'
            });
        }, i * 4000); 
    });
}

// კროსვორდის ლოგიკა
document.addEventListener("DOMContentLoaded", () => {
    const rows = document.querySelectorAll('.word-cells');
    rows.forEach(row => {
        const word = row.getAttribute('data-word');
        for (let i = 0; i < word.length; i++) {
            const input = document.createElement('input');
            input.type = 'text'; input.maxLength = 1; input.classList.add('cell');
            row.appendChild(input);

            input.addEventListener('input', (e) => {
                if (e.target.value.length === 1 && input.nextElementSibling) { input.nextElementSibling.focus(); }
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === "Backspace" && e.target.value === "" && input.previousElementSibling) { input.previousElementSibling.focus(); }
            });
        }
    });
});

function checkCrossword() {
    const rows = document.querySelectorAll('.word-cells');
    let correctCount = 0; const totalCount = rows.length;

    rows.forEach(row => {
        const correctWord = row.getAttribute('data-word').toLowerCase();
        const inputs = row.querySelectorAll('.cell');
        let userWord = "";
        inputs.forEach(input => userWord += input.value.trim());
        userWord = userWord.toLowerCase();

        if (userWord === correctWord) {
            correctCount++;
            inputs.forEach(input => { input.classList.add('correct'); input.classList.remove('wrong'); });
        } else {
            inputs.forEach(input => { input.classList.add('wrong'); input.classList.remove('correct'); });
        }
    });

    const resultBox = document.getElementById("result-container");
    const scoreText = document.getElementById("score-text");
    const congratsText = document.getElementById("congrats-text");

    scoreText.innerText = `${totalCount}-დან ${correctCount} სწორი პასუხია! ✨`;
    resultBox.style.display = "block";

    if (correctCount === totalCount) {
        congratsText.innerText = "გილოცავთ, თქვენი სიყვარული ნამდვილია! 🤍";
        congratsText.style.color = "#ff758f";
        createHeartsShower();
    } else {
        congratsText.innerText = "სცადე ზოგიერთი სიტყვა თავიდან... 🤍";
        congratsText.style.color = "#6b5b52";
    }
}

function createHeartsShower() {
    const container = document.getElementById("hearts-container");
    const heartSymbols = ["❤️", "💖", "❤", "❤", "❤"];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement("div");
            heart.classList.add("falling-heart");
            heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.animationDuration = (Math.random() * 2 + 1.5) + "s";
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 3500);
        }, i * 60);
    }
}