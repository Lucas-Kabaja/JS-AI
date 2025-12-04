document.addEventListener('DOMContentLoaded', () => {
 
    // nastaví náhodné exponenty do tlačítek po načtení stránky
    document.querySelectorAll('.exp-btn').forEach(button => {
        let randomExp = Math.floor(Math.random() * 10) + 1; // 1–10
        button.dataset.exp = randomExp;
        button.textContent = randomExp;
 
        button.onclick = () => {
            let exp = parseInt(button.dataset.exp);
            let value = Math.pow(2, exp);
 
            document.querySelector('#result').textContent = `2^${exp} = ${value}`;
        };
    });
 
});
 