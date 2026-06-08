document.addEventListener('DOMContentLoaded', () => {
    const slideData = [
        { title: "Explore", desc: "Discover new things", image: "https://picsum.photos/id/0/600/300" },
        { title: "Innovate", desc: "Create solutions", image: "https://picsum.photos/id/1/600/300" },
        { title: "Build", desc: "Make it real", image: "https://picsum.photos/id/2/600/300" }
    ];

    const slideTrack = document.getElementById('slideTrack');
    const prevBtn = document.getElementById('prevSlideBtn');
    const nextBtn = document.getElementById('nextSlideBtn');
    let currentSlide = 0;

    function renderActiveSlide(index) {
        if (index >= slideData.length) currentSlide = 0;
        else if (index < 0) currentSlide = slideData.length - 1;
        else currentSlide = index;

        const data = slideData[currentSlide];

        slideTrack.innerHTML = `
            <div class="slide-block">
                <img src="${data.image}" alt="${data.title}">
                <div class="slide-text">
                    <h2>${data.title}</h2>
                    <p>${data.desc}</p>
                </div>
            </div>
        `;
    }

    nextBtn.onclick = function () {
        renderActiveSlide(currentSlide + 1);
    };

    prevBtn.onclick = function () {
        renderActiveSlide(currentSlide - 1);
    };

    renderActiveSlide(0);

    const modal = document.getElementById('myModal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');

    openModalBtn.onclick = () => modal.style.display = 'flex';
    closeModalBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };

    const form = document.getElementById('registrationForm');
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    const usernameRegex = /^[a-zA-Z0-9]{3,15}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    function checkPattern(input, regex) {
        const group = input.parentElement;
        if (regex.test(input.value.trim())) {
            group.className = 'form-group success';
            return true;
        } else {
            group.className = 'form-group error';
            return false;
        }
    }

    form.onsubmit = function (e) {
        e.preventDefault();

        const uValid = checkPattern(username, usernameRegex);
        const eValid = checkPattern(email, emailRegex);
        const pValid = checkPattern(password, passwordRegex);

        if (uValid && eValid && pValid) {
            alert('Form Successfully Validated!');
            form.reset();
            modal.style.display = 'none';
            document.querySelectorAll('.form-group').forEach(div => div.className = 'form-group');
        }
    };

    const chatLogs = document.getElementById('chatLogs');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');


    const OPENROUTER_API_KEY = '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';

    async function sendMessage() {
        const userMsg = chatInput.value.trim();
        if (!userMsg) return;

        const userDiv = document.createElement('div');
        userDiv.className = 'msg user';
        userDiv.innerText = userMsg;
        chatLogs.appendChild(userDiv);
        chatInput.value = '';

        const botDiv = document.createElement('div');
        botDiv.className = 'msg bot';
        botDiv.innerText = 'Thinking...';
        chatLogs.appendChild(botDiv);
        chatLogs.scrollTop = chatLogs.scrollHeight;

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENROUTER_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'mistralai/mistral-7b-instruct:free',
                    messages: [
                        { role: 'user', content: userMsg }
                    ]
                })
            });

            if (!response.ok) throw new Error('API request failed');

            const data = await response.json();
            const reply = data.choices[0].message.content;
            botDiv.innerText = reply;

        } catch (error) {
            botDiv.innerText = 'Sorry, something went wrong. Please try again later.';
        }

        chatLogs.scrollTop = chatLogs.scrollHeight;
    }

    sendBtn.onclick = sendMessage;
    chatInput.onkeypress = function (e) {
        if (e.key === 'Enter') sendMessage();
    };

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.onsubmit = function (e) {
            e.preventDefault();
            alert('Message sent successfully!');
            contactForm.reset();
        };
    }
});