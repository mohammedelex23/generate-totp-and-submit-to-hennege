
const axios = require('axios');
const base64 = require('base-64');
const utf8 = require('utf8');
const hotpTotpGenerator = require('hotp-totp-generator');

const ReqJSON = {
  github_url: 'https://gist.github.com/mohammedelex23/6e8d0714c93bc8ee4d49421ad303327a',
  contact_email: 'mohammedismailwarith@gmail.com',
  "solution_language": "python"
};

const stringData = JSON.stringify(ReqJSON);
const URL = 'https://api.challenge.hennge.com/challenges/backend-recursion/004';
const sharedSecret = ReqJSON.contact_email + 'HENNGECHALLENGE004';

const MyTOTP = hotpTotpGenerator.totp({
  key: sharedSecret,
  T0: 0,
  X: 30,
  algorithm: 'sha512',
  digits: 10,
});

const authStringUTF = ReqJSON.contact_email + ':' + MyTOTP;
const bytes = utf8.encode(authStringUTF);
const encoded = base64.encode(bytes);

const createReq = async () => {
  try {
    const config = {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
         Authorization: 'Basic ' + encoded,
      },
    };

    console.log('Making request', { URL, ReqJSON, config });

    const response = await axios.post(URL, stringData, config);
    console.log(response.data);
  } catch (err) {
    console.error(err.response.data);
  }
};

createReq();
