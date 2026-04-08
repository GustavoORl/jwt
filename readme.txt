API rest - Uma API REST (ou RESTful API) é um tipo de interface de comunicação entre sistemas que segue os princípios da arquitetura REST — Representational State Transfer.

Em outras palavras, é uma maneira padronizada de sistemas trocarem dados pela internet, geralmente usando o protocolo HTTP (o mesmo usado pelos sites).

🧠 Conceito básico

Uma API (Application Programming Interface) é um conjunto de regras que permite que um programa se comunique com outro.
O REST define como essa comunicação deve ser feita.

⚙️ Princípios principais do REST

Cliente-servidor
O cliente (ex: um app web ou mobile) faz requisições; o servidor (a API) responde.

Sem estado (stateless)
Cada requisição é independente — o servidor não guarda informações de requisições anteriores.

Uso de métodos HTTP
A API usa métodos padronizados do HTTP para indicar o tipo de operação:

GET → buscar dados

POST → criar dados

PUT → atualizar dados

DELETE → apagar dados

URLs representam recursos
Cada recurso (ex: usuário, produto, pedido) tem um endpoint único:

Formato de dados padronizado
Normalmente as APIs REST usam JSON para enviar e receber dados,


api rest: temos rotas que são os endpoints, fazemos o processamento, acessamos o banco de dados,
armazena dados, le dados.

a grande diferença é que na api rest não temos a camada de view; 


BCRYPTJS =========================================
//bcryptjs basicamente criptografa a senha do usuário, gerando um "código" (diferente a cada execução), 
//e quando comparamos a entrada do usuário com o código salvo, ele retorna true or false;

//então nunca mandamos a senha para o banco de dados, nós criptografamos ela e mandamos, ai o "código",
//armazenado no DB é utilizado para fazer a verificação da senha com true or false, mas sem que saibamos qual é ela;


const bcrypt = require('bcryptjs');

const password = "Minha Senha";

//Gera um salt — uma sequência aleatória de caracteres usada para “embaralhar” a senha antes de gerar o hash. 
const salt = bcrypt.genSaltSync(14);

//Cria o hash da senha, misturando a senha original com o salt gerado.
const cryptPassword = bcrypt.hashSync(password, salt);
//O bcrypt pega sua senha (minhaSenha123), mistura com o salt e aplica várias rodadas de hashing (14 vezes, no caso).
//O resultado é um hash irreversível, ou seja, não dá pra descobrir a senha original.

//Compara uma senha em texto puro com o hash salvo no banco de dados.
const savedDBPassword = "$2b$14$P2WZNa9.ijhFqX5bt9cRdeQNyED6US150t3ByJGGfEmCHd7xhdPPa";
console.log(bcrypt.compareSync(password, savedDBPassword));
//O bcrypt pega a senha digitada (password), aplica o mesmo processo de hashing usando o salt embutido no hash salvo, E compara o resultado final com o hash do banco.

===================================================

TOKEN ----------------------------------------------
estamos trabalhando com login, então o usuário manda uma requisição do frontend junto com email e senha,
nós fazemos essa checagem do usuário no banco de dados para ver se aquele nome existe e se a senha bate com a armazenada, ai ele pode acessar as coisa da aplicação,
Só que, como estamos utilizando esse modelo de api REST, nós não armazenamos nenhum dado do usuário no nosso backend, toda vez que o usuário quer acessar alguma coisa do backend,
ele precisa mandar as credenciais (algo que identifique ele) dele, só que ele não pode ficar mandando usuário e senha toda hora, e para cada ação no backend ficarmos verificando usuário e senha, não faz sentido.
Para isso, utilizamos os TOKENs, uma fez que ele faz o login, nós criamos um TOKEN que vai conter um dado, e vai gerar uma string, essa string vai ser uma string unica baseada nesse dado e também em uma palavra chave
e essa palavra chave apenas o nosso backend sabe, e uma vez gerado esse TOKEN nós mandamos para o usuário, no frontend, lá no frontend ele vai armazenar isso no localstorage ou em algum lugar, e toda nova requisição que ele fizer
ele vai mandar esse TOKEN, só que esse TOKEN vai conter um identificador, com esse identificador, nós conseguimos saber se ele pode ou não acessar algum serviço da aplicação.