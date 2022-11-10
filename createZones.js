const minimist = require('minimist');//parse argument options
const axios = require('axios'); //Make http requests from node.js and supports Promises API
//const fs = require('fs');

const args = minimist(process.argv.slice(2));

const host = 'https://api.us1.kt1.io/fleet/v2';
const username = args['username'];
const password = args['password'];


async function wait(ms) {
    await new Promise((resolve) => {
        setTimeout(resolve, ms || 1000);
    });
}


async function run() {

    try {

        // For this sample we're authenticating with a username and password. For production use you'll most likely 
        // want to use an API key instead.
        const auth = (await axios.post(host + '/auth/signin', {
            username: username,
            password: password
        })).data;

        //const user = auth.users.find(x => x.owner.type === 'vendor');
        //if (!user) throw new Error('This sample expects a vendor level user.');


        //const rootCompany = user.owner; // retrieve the id of the company that owns this user
        const accessToken = auth.accessToken;
        // set our access token header globally
        axios.defaults.headers.common['x-access-token'] = accessToken;

        console.log(accessToken);

    

    } catch (err) {
        console.log('EXPORT FAILED');
        if (err.isAxiosError) {
            console.error(err.response.data);
        } else {
            console.error(err);
        }
    }

}

run();