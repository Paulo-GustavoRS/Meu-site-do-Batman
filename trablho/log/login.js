function addPasswordToggles() {
    const ids = ['password', 'reg_senha', 'reg_senha2'];
    ids.forEach(id => {
        const input = document.getElementById(id);
        if (!input) return;
        // evita criar dois botões se já existir
        if (input.nextElementSibling && input.nextElementSibling.classList && input.nextElementSibling.classList.contains('pwd-toggle-btn')) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm btn-outline-secondary pwd-toggle-btn';
        btn.style.marginLeft = '6px';
        btn.textContent = 'Mostrar';
        btn.addEventListener('click', () => {
            if (input.type === 'password') {
                input.type = 'text';
                btn.textContent = 'Ocultar';
            } else {
                input.type = 'password';
                btn.textContent = 'Mostrar';
            }
        });

        input.insertAdjacentElement('afterend', btn);
    });
}

// chame dentro de initLoginPage()
function initLoginPage() {
    const sess = getSession();
    if (sess) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);

    // adiciona os botões Mostrar/Ocultar para os inputs de senha
    addPasswordToggles();
}

const DB_KEY = 'db_usuarios_v3';
const SESSION_KEY = 'usuario_corrente_v3';
const LOGIN_URL = 'login.html'; // caminho para a página de login (usado por outras páginas)
const HOME_URL = '../public/index.html'; // <-- redireciona para public/index.html após login

function handleLogin(event) {
    event.preventDefault();

    const form = event.target;
    const login = form.querySelector('[name="login"]').value;
    const senha = form.querySelector('[name="senha"]').value;

    const db = JSON.parse(localStorage.getItem(DB_KEY)) || {};
    const user = db[login];

    if (!user) {
        return alert('Usuário não encontrado');
    }

    if (user.senha !== senha) {
        return alert('Senha incorreta');
    }

    setSession({ login: user.login, nome: user.nome, email: user.email });
    window.location.href = HOME_URL;
}

function handleRegister(event) {
    event.preventDefault();

    const form = event.target;
    const login = form.querySelector('[name="login"]').value;
    const nome = form.querySelector('[name="nome"]').value;
    const email = form.querySelector('[name="email"]').value;
    const senha = form.querySelector('[name="senha"]').value;
    const senha2 = form.querySelector('[name="senha2"]').value;

    if (senha !== senha2) {
        return alert('As senhas não conferem');
    }

    const db = JSON.parse(localStorage.getItem(DB_KEY)) || {};

    if (db[login]) {
        return alert('Usuário já existe');
    }

    db[login] = { nome, email, senha };
    localStorage.setItem(DB_KEY, JSON.stringify(db));

    setSession({ login, nome, email });
    window.location.href = HOME_URL;
}
