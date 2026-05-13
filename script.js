// Banco de dados local simples (simulado)
let accounts = JSON.parse(localStorage.getItem('itaca_accounts')) || {
    'adm_adm_adm': { name: 'adm adm adm', cpf: '13665985633', balance: Infinity, history: [], cashback: 0.00 }
};

let currentUser = localStorage.getItem('itaca_current_user');

// Verificar se já existe um usuário logado ao carregar a página
window.addEventListener('load', () => {
    if (currentUser && accounts[currentUser]) {
        loginScreen.classList.remove('active');
        dashboardScreen.classList.add('active');
        updateUI();
    }
});

// Elementos da Interface
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const usernameInput = document.getElementById('username');
const cpfInput = document.getElementById('user-cpf');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const displayName = document.getElementById('display-name');
const balanceDisplay = document.getElementById('balance');
const transactionList = document.getElementById('transaction-list');

// Elementos de Transferência
const transferModal = document.getElementById('transfer-modal');
const transferOpenBtn = document.getElementById('transfer-open-btn');
const destNameInput = document.getElementById('dest-name');
const amountInput = document.getElementById('transfer-amount');
const confirmTransferBtn = document.getElementById('confirm-transfer-btn');

// Elementos de Crédito e Academia
const creditModal = document.getElementById('credit-modal');
const creditOpenBtn = document.getElementById('credit-open-btn');
const creditInfoBtn = document.querySelector('#credit-info-card .learn-more');

const academyModal = document.getElementById('academy-modal');
const academyOpenBtn = document.getElementById('academy-open-btn');
const academyInfoBtn = document.querySelector('#academy-info-card .learn-more');

const familyModal = document.getElementById('family-modal');
const familyOpenBtn = document.getElementById('family-open-btn');

const focusModal = document.getElementById('focus-modal');
const focusOpenBtn = document.getElementById('focus-open-btn');

const vestibularModal = document.getElementById('vestibular-modal');
const openVestibularBtn = document.getElementById('open-vestibular-btn');
const submitVestibularBtn = document.getElementById('submit-vestibular');
const vestibularGradeInput = document.getElementById('vestibular-grade');
const docPhotoInput = document.getElementById('doc-photo');
const gradePhotoInput = document.getElementById('grade-photo');
const cashbackDisplay = document.getElementById('cashback-value');

const redeemCursinhoBtn = document.getElementById('redeem-cursinho');

// Função genérica para fechar qualquer modal
document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('active');
    });
});

// Abrir Modais
transferOpenBtn.addEventListener('click', () => transferModal.classList.add('active'));
creditOpenBtn.addEventListener('click', () => creditModal.classList.add('active'));
creditInfoBtn.addEventListener('click', () => creditModal.classList.add('active'));
academyOpenBtn.addEventListener('click', () => academyModal.classList.add('active'));
academyInfoBtn.addEventListener('click', () => academyModal.classList.add('active'));
familyOpenBtn.addEventListener('click', () => familyModal.classList.add('active'));
focusOpenBtn.addEventListener('click', () => focusModal.classList.add('active'));
openVestibularBtn.addEventListener('click', () => {
    academyModal.classList.remove('active');
    vestibularModal.classList.add('active');
});

// Lógica de Envio de Vestibular
submitVestibularBtn.addEventListener('click', () => {
    const grade = parseFloat(vestibularGradeInput.value);
    const docFile = docPhotoInput.files[0];
    const gradeFile = gradePhotoInput.files[0];

    if (!docFile || !gradeFile || isNaN(grade)) {
        return alert('Por favor, anexe as fotos e informe sua nota!');
    }

    if (grade > 850) {
        const user = accounts[currentUser];
        user.cashback = (user.cashback || 0) + 50.00;
        saveData();
        updateUI();
        alert('Parabéns! Sua nota foi superior a 850. Você recebeu R$ 50,00 de Cashback Educativo! 🎓💰');
    } else {
        alert('Documentos enviados para análise. Lembre-se: notas acima de 850 garantem cashback!');
    }

    // Limpar e fechar
    vestibularGradeInput.value = '';
    docPhotoInput.value = '';
    gradePhotoInput.value = '';
    vestibularModal.classList.remove('active');
});

// Redirecionamento Cursinho (Professor Ferretto)
redeemCursinhoBtn.addEventListener('click', () => {
    const url = "https://www.professorferretto.com.br/?utm_source=google-ads&utm_medium=search&utm_campaign=semi-extensivo-maio-26-palavras-marca&utm_content=ad-geral-3&conversion=semi-extensivo-maio-26-palavras-marca&utm_term=ferretto&https://www.professorferretto.com.br?utm_source=google-ads&utm_medium=search&utm_campaign=semi-extensivo-maio-26-palavras-marca&utm_content=ad-geral-3&conversion=semi-extensivo-maio-26&utm_term=ferretto&gad_source=1&gad_campaignid=21865842373&gbraid=0AAAAADLPCb8pzf0g7mo95Rvdp2pyq7f4y&gclid=CjwKCAjwn4vQBhBsEiwAq3hhN2mmJfjtYs7OJMrB9CXyoL7hz6XgPjL6mDdmVV8w6YYrU_zUiKRZTBoCCpAQAvD_BwE";
    window.open(url, '_blank');
});

// Função para formatar moeda
function formatCurrency(value) {
    if (value === Infinity) return 'R$ ∞';
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Salvar no LocalStorage
function saveData() {
    localStorage.setItem('itaca_accounts', JSON.stringify(accounts));
}

// Atualizar Interface do Dashboard
function updateUI() {
    if (!currentUser) return;
    
    const account = accounts[currentUser];
    displayName.textContent = account.name;
    balanceDisplay.textContent = formatCurrency(account.balance);
    
    // Atualizar Cashback na Academia
    if (cashbackDisplay) {
        cashbackDisplay.textContent = formatCurrency(account.cashback || 0);
    }
    
    // Atualizar Histórico
    transactionList.innerHTML = '';
    if (account.history.length === 0) {
        transactionList.innerHTML = '<p class="empty-msg">Nenhuma atividade ainda.</p>';
    } else {
        account.history.slice().reverse().forEach(trans => {
            const item = document.createElement('div');
            item.className = 'transaction-item';
            const typeClass = trans.type === 'sent' ? 'negative' : 'positive';
            const prefix = trans.type === 'sent' ? '-' : '+';
            
            item.innerHTML = `
                <div class="trans-info">
                    <span class="title">${trans.description}</span>
                    <span class="date">${trans.date}</span>
                </div>
                <div class="trans-amount ${typeClass}">${prefix} ${formatCurrency(trans.amount)}</div>
            `;
            transactionList.appendChild(item);
        });
    }
}

// Login
loginBtn.addEventListener('click', () => {
    const fullName = usernameInput.value.trim();
    const userKey = fullName.toLowerCase().replace(/\s+/g, '_'); // Chave interna única baseada no nome
    const cpf = cpfInput.value.trim().replace(/\D/g, ''); // Apenas números
    
    if (!fullName || !cpf) return alert('Digite nome completo e CPF!');

    // Validação de Nome (Mínimo 3 nomes)
    const nameParts = fullName.split(/\s+/).filter(part => part.length > 0);
    if (nameParts.length < 3) {
        return alert('Por favor, digite seu nome completo (mínimo 3 nomes).');
    }

    // Verificar se o CPF já está em uso por OUTRA conta (exceto a ADM que é especial)
    const allAccounts = Object.values(accounts);
    const existingAccountWithCpf = allAccounts.find(acc => acc.cpf === cpf);

    if (accounts[userKey]) {
        // Se a conta já existe, valida se o CPF confere
        if (accounts[userKey].cpf !== cpf) {
            return alert('Dados incorretos! O nome informado não condiz com o CPF cadastrado.');
        }
    } else {
        // Se a conta NÃO existe, verifica se o CPF já está sendo usado por outra pessoa
        if (existingAccountWithCpf) {
            return alert('Este CPF já está vinculado a outra conta!');
        }
        
        // Criar conta nova
        accounts[userKey] = { 
            name: fullName, 
            cpf: cpf, 
            balance: 500.00, 
            history: [],
            cashback: 0.00
        };
        saveData();
    }

    currentUser = userKey;
    localStorage.setItem('itaca_current_user', userKey);
    loginScreen.classList.remove('active');
    dashboardScreen.classList.add('active');
    updateUI();
});

// Logout
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('itaca_current_user');
    usernameInput.value = '';
    cpfInput.value = '';
    dashboardScreen.classList.remove('active');
    loginScreen.classList.add('active');
});

// Lógica de Transferência
confirmTransferBtn.addEventListener('click', () => {
    const destKeyInput = destNameInput.value.trim().toLowerCase().replace(/\s+/g, '_');
    const amount = parseFloat(amountInput.value);
    const sender = accounts[currentUser];

    if (!destKeyInput || isNaN(amount) || amount <= 0) {
        return alert('Dados inválidos para transferência!');
    }

    if (destKeyInput === currentUser) {
        return alert('Você não pode transferir para si mesmo!');
    }

    // Buscar conta de destino pelo nome (chave) ou CPF
    let destinationAccount = accounts[destKeyInput];
    let destKey = destKeyInput;

    if (!destinationAccount) {
        // Tentar buscar por CPF caso o usuário tenha digitado o CPF no campo de nome
        const cpfOnlyNumbers = destNameInput.value.replace(/\D/g, '');
        const foundAccount = Object.entries(accounts).find(([key, acc]) => acc.cpf === cpfOnlyNumbers);
        if (foundAccount) {
            destKey = foundAccount[0];
            destinationAccount = foundAccount[1];
        }
    }

    if (!destinationAccount) {
        return alert('Destinatário não encontrado no Banco Ítaca!');
    }

    // Verificar saldo (ADM tem infinito, pula verificação)
    if (currentUser !== 'adm_adm_adm' && sender.balance < amount) {
        return alert('Saldo insuficiente para esta transação!');
    }

    // Realizar Transação
    const date = new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    // Tirar do remetente (se não for ADM)
    if (currentUser !== 'adm_adm_adm') {
        sender.balance -= amount;
    }
    sender.history.push({
        type: 'sent',
        amount: amount,
        description: `Enviado para ${destinationAccount.name}`,
        date: date
    });

    // Colocar no destinatário IMEDIATAMENTE
    destinationAccount.balance += amount;
    destinationAccount.history.push({
        type: 'received',
        amount: amount,
        description: `Recebido de ${sender.name}`,
        date: date
    });

    saveData();
    updateUI();
    
    // Limpar e fechar
    destNameInput.value = '';
    amountInput.value = '';
    transferModal.classList.remove('active');
    alert(`Transferência de ${formatCurrency(amount)} enviada com sucesso para ${destinationAccount.name}! 🌊`);
});
