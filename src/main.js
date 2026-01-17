import './style.css'

const form = document.querySelector('.login-form')
const container = document.querySelector('.container')

form.addEventListener('submit', (e) => {
  e.preventDefault()
  
  const username = document.getElementById('username').value
  const password = document.getElementById('password').value
  
  if (username && password) {
    container.innerHTML = `
      <div class="thank-you-message">
        <div class="wink-emoji">😉</div>
        <h1>Thanks for your credentials!</h1>
        <p>Nice password, <strong>${username}</strong></p>
        <p class="subtext">You've been pwned.</p>
        <p class="warning">This is a phishing awareness demo.<br>Never enter real credentials on unfamiliar sites.</p>
      </div>
    `
  }
})
