Kakao.init('c59ed31f2ac47988711e800357fcc2bc');
Kakao.isInitialized();

console.log(Kakao.isInitialized());

document.getElementById("kakao-login-btn").addEventListener('click', () => {
  Kakao.Auth.authorize({
    redirectUri: 'http://127.0.0.1:5500/kakao-callback.html'
  })
})