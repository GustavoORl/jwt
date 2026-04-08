const jwt = require('jsonwebtoken');

const user = {
    id:20,
    name: "João",
    username: "joao@gmail.com",
    password: "1234567"
}

const secret = "abc123def456"



function createToken(){
    const token = jwt.sign({id: user.id, username: user.username}, secret, {expiresIn:60});
    console.log(token);
}

// createToken();

// console.log(token);

function testToken(token){
    try {
        const validData = jwt.verify(token, secret);
        console.log(validData);
    } catch (error) {
        console.log(error);
    }

}


testToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjAsInVzZXJuYW1lIjoiam9hb0BnbWFpbC5jb20iLCJpYXQiOjE3NjA0NzQ3OTAsImV4cCI6MTc2MDQ3NDg1MH0.crWYXsHZA7PG7xpzm-eUA-h1wl09Q5xH1AaiGjWRu2g')

