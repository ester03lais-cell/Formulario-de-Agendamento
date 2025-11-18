const enviarAgendamento = document.getElementById("enviarAgendamento");
const formularioPrincipal = document.getElementById("formularioPrincipal");

const tipoExame = document.getElementById("tipoExame");
const tipoExameOutro = document.getElementById("tipoExameOutro");

tipoExame.addEventListener("change", function () {
  if (tipoExame.value === "outro") {
    tipoExameOutro.style.display = "block";
  } else {
    tipoExameOutro.style.display = "none";
    tipoExameOutro.value = "";
  }
});
function calcularIdade(dataNascimento) {
  const nascimento = new Date(dataNascimento);
  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mesDiff = hoje.getMonth() - nascimento.getMonth();
  const diaDiff = hoje.getDate() - nascimento.getDate();
  if (mesDiff < 0 || (mesDiff === 0 && diaDiff < 0)) {
    idade--;
  }
  return idade;
}

function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/\D/g, "");
  if (cnpj.length !== 14) return false;
  if (/^(\d)\1+$/.test(cnpj)) return false;

  const calcularDigito = (cnpjSlice) => {
    let soma = 0;
    let pos = cnpjSlice.length - 7;
    for (let i = cnpjSlice.length; i >= 1; i--) {
      soma += cnpjSlice[cnpjSlice.length - i] * pos--;
      if (pos < 2) pos = 9;
    }
    const resultado = soma % 11;
    return resultado < 2 ? 0 : 11 - resultado;
  };

  const digito1 = calcularDigito(cnpj.slice(0, 12));
  const digito2 = calcularDigito(cnpj.slice(0, 12) + digito1);

  return cnpj.endsWith(`${digito1}${digito2}`);
}

function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, "");
  if (cpf.length !== 11) return false;
  if (/^(\d)\1+$/.test(cpf)) return false; // rejeita sequências

  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9))) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(10))) return false;

  return true;
}

const validators = {
  email: (value) => validator.isEmail(value) || "E-mail inválido",

  razaoSocial: (value) =>
    (value.length >= 3 && value.length <= 100) ||
    "A Razão Social deve conter entre 3 e 100 caracteres",

  cnpj: (value) => {
    const clean = value.replace(/\D/g, "");
    return (clean.length === 14 && validarCNPJ(clean)) || "CNPJ inválido";
  },

  nomePortal: (value) =>
    (value.length >= 3 && value.length <= 100) ||
    "O nome do Portal deve conter entre 3 e 100 caracteres",

  nomeResponsavel: (value) =>
    (value.length >= 3 && value.length <= 100) ||
    "O nome do responsável deve conter entre 3 e 100 caracteres",

  numeroResponsavel: (value) => {
    const clean = value.replace(/\D/g, "");
    return (
      (clean.length >= 10 && clean.length <= 11) ||
      "Número de telefone inválido. Deve conter DDD e número corretamente."
    );
  },

  nomeColaborador: (value) =>
    (value.length >= 3 && value.length <= 100) ||
    "O nome do colaborador(a) deve conter entre 3 e 100 caracteres",

  cargoColaborador: (value) =>
    (value.length >= 3 && value.length <= 100) ||
    "O cargo deve conter entre 3 e 100 caracteres",

  dataNascimento: (value) => {
    if (!value) return "Data de nascimento é obrigatória";
    const idade = calcularIdade(value);
    return idade >= 14 || "O colaborador(a) deve ter pelo menos 14 anos";
  },

  cpf: (value) => validarCPF(value) || "CPF inválido",

  tipoExame: (value) => (value ? true : "Selecione o tipo de exame"),

  tipoExameOutro: (value) =>
    tipoExame.value !== "outro" ||
    value.trim() !== "" ||
    "Por favor, descreva o tipo de exame",

  dataExame: (value) => {
    if (!value) return "A data do exame é obrigatória";

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const [ano, mes, dia] = value.split("-").map(Number);
    const exameData = new Date(ano, mes - 1, dia); // aqui fica certinho

    return exameData >= hoje || "A data do exame não pode ser anterior a hoje";
  },
};

function getFormData() {
  return {
    email: document.getElementById("email").value,
    razaoSocial: document.getElementById("razaoSocial").value,
    cnpj: document.getElementById("cnpj").value,
    nomePortal: document.getElementById("nomePortal").value,
    nomeResponsavel: document.getElementById("nomeResponsavel").value,
    numeroResponsavel: document.getElementById("numeroResponsavel").value,
    nomeColaborador: document.getElementById("nomeColaborador").value,
    cargoColaborador: document.getElementById("cargoColaborador").value,
    dataNascimento: document.getElementById("dataNascimento").value,
    cpf: document.getElementById("cpf").value,
    tipoExame: tipoExame.value,
    tipoExameOutro: tipoExameOutro.value,
    dataExame: document.getElementById("dataExame").value,
  };
}

function validarFormulario(data) {
  let valido = true;
  for (let campo in validators) {
    const validacao = validators[campo](data[campo]);
    const erroSpan = document.getElementById(
      "erro" + campo.charAt(0).toUpperCase() + campo.slice(1)
    );
    if (validacao !== true) {
      erroSpan.innerText = validacao;
      valido = false;
    } else {
      erroSpan.innerText = "";
    }
  }

  return valido;
}

formularioPrincipal.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = getFormData();
  if (!validarFormulario(formData)) return;

  alert("Formulário válido! Pronto para enviar.");
});
