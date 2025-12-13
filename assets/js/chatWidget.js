

export function initChatbot() {
    // 1. Tạo HTML cho Chatbox và chèn vào cuối trang web
    const chatboxHTML = `
    <div class="container">
        <div class="chatbox">
            <div class="chatbox__support">
                <div class="chatbox__header">
                    <div class="chatbox__image--header">
                        <img src="./assets/images/AI_logo.jpg" alt="image">
                    </div>
                    <div class="chatbox__content--header">
                        <h4 class="chatbox__heading--header">Hỗ trợ du lịch</h4>
                        <p class="chatbox__description--header">Xin chào. Tôi là trợ lý ảo. Tôi có thể giúp gì cho bạn?</p>
                    </div>
                </div>
                <div class="chatbox__messages">
                    <div></div>
                </div>
                <div class="chatbox__footer">
                    <input type="text" placeholder="Viết tin nhắn...">
                    <button class="chatbox__send--footer send__button">Gửi</button>
                </div>
            </div>
            <div class="chatbox__button">
               <button><img src="./assets/images/chatbox-icon.svg" onerror="this.src='https://img.icons8.com/ios-filled/50/000000/chat.png'" style="width: 30px;" /></button>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatboxHTML);

    // 2. Logic xử lý Chatbot (Chuyển từ file app.js cũ sang đây)
    class Chatbox {
        constructor() {
            this.args = {
                openButton: document.querySelector('.chatbox__button'),
                chatBox: document.querySelector('.chatbox__support'),
                sendButton: document.querySelector('.send__button')
            }

            this.state = false;
            this.messages = [];
        }

        display() {
            const {openButton, chatBox, sendButton} = this.args;

            openButton.addEventListener('click', () => this.toggleState(chatBox))

            sendButton.addEventListener('click', () => this.onSendButton(chatBox))

            const node = chatBox.querySelector('input');
            node.addEventListener("keyup", ({key}) => {
                if (key === "Enter") {
                    this.onSendButton(chatBox)
                }
            })
        }

        toggleState(chatbox) {
            this.state = !this.state;

            // show or hides the box
            if(this.state) {
                chatbox.classList.add('chatbox--active')
            } else {
                chatbox.classList.remove('chatbox--active')
            }
        }

        onSendButton(chatbox) {
            var textField = chatbox.querySelector('input');
            let text1 = textField.value
            if (text1 === "") {
                return;
            }

            let msg1 = { name: "User", message: text1 }
            this.messages.push(msg1);

            // Gửi request đến Server Python (Cổng 5000)
            fetch('https://chatbot-website-oogx.onrender.com/predict', {
                method: 'POST',
                body: JSON.stringify({ message: text1 }),
                mode: 'cors',
                headers: {
                  'Content-Type': 'application/json'
                },
              })
              .then(r => r.json())
              .then(r => {
                let msg2 = { name: "Sam", message: r.answer };
                this.messages.push(msg2);
                this.updateChatText(chatbox)
                textField.value = ''

            }).catch((error) => {
                console.error('Error:', error);
                // Hiển thị thông báo lỗi nhẹ nhàng cho người dùng
                let msgError = { name: "Sam", message: "Xin lỗi, server đang bận. Bạn hãy kiểm tra file app.py đã chạy chưa nhé!" };
                this.messages.push(msgError);
                this.updateChatText(chatbox)
                textField.value = ''
              });
        }

        updateChatText(chatbox) {
            var html = '';
            this.messages.slice().reverse().forEach(function(item, index) {
                if (item.name === "Sam")
                {
                    html += '<div class="messages__item messages__item--visitor">' + item.message + '</div>'
                }
                else
                {
                    html += '<div class="messages__item messages__item--operator">' + item.message + '</div>'
                }
              });

            const chatmessage = chatbox.querySelector('.chatbox__messages');
            chatmessage.innerHTML = html;
        }
    }

    const chatbox = new Chatbox();
    chatbox.display();
}