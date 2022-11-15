const minimist = require('minimist');//parse argument options
const axios = require('axios'); //Make http requests from node.js and supports Promises API
//const fs = require('fs');

const args = minimist(process.argv.slice(2));

const host = 'https://api.us1.kt1.io/fleet/v2';
const username = args['username'];
const password = args['password'];

var dots = new Array();


async function wait(ms) {
    await new Promise((resolve) => {
        setTimeout(resolve, ms || 1000);
    });
}


async function run() {

    try {

        // For this sample we're authenticating with a username and password.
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

        //console.log(accessToken);
        //createWholeSquare(0.1,44.492373,-87.929297);
        var n = 'X26';
    
            
        //
        const createZoneResponse = (await axios.post(host + '/entities/zones', {
            name: n,
            group: {    
                id:'3c6ea835-b797-4699-a4b8-2db912dc80e0' 
            },
            costCentre: {
                id:'9e14acc0-fca5-4b9a-898a-16354c7a91ac'
            },
            state: 'active',
            zoneType: 'location',
            /*points: [
                {"x":-87.92866734529196,"y":44.49282215851803},
                {"x":-87.92992666440679,"y":44.49282215159939},
                {"x":-87.92992666440679,"y":44.49192383110406},
                {"x":-87.92866736468957,"y":44.49192382418563}
            ],*/
            points: dots,
            ownerId: '3acd2bc9-499e-4407-b0ac-c06dfbe7d6ad'
            
      })).data;  



    } catch (err) {
        console.log('API CALL FAILED');
        if (err.isAxiosError) {
            console.error(err.response.data);
        } else {
            console.error(err);
        }
    }

}

function degreesToRadians(deg) {
    //var pi = Math.PI;
    return deg * (Math.PI/180);
}

function radiansToDegrees(rad) {
    return rad * (180/Math.PI);
}

function createUpperRightCorner(dis,lat,lon){ //Distance in KM
      var R = 6378.1;  //Radius of the Earth
    var brng = degreesToRadians(90); //True east 
    var d = dis/2; //Make perfect square
    var lat1 = degreesToRadians(lat); //Current lat point converted to radians
    var lon1 = degreesToRadians(lon); //Current long point converted to radians

    var lat2 = Math.asin( Math.sin(lat1)*Math.cos(d/R) +
            Math.cos(lat1)*Math.sin(d/R)*Math.cos(brng));

    var lon2 = lon1 + Math.atan2(Math.sin(brng)*Math.sin(d/R)*Math.cos(lat1),
            Math.cos(d/R)-Math.sin(lat1)*Math.sin(lat2));

    lat2 = radiansToDegrees(lat2);
    lon2 = radiansToDegrees(lon2);  //console.log("temp: "+lat2 + ", " + lon2);
    
    brng = degreesToRadians(360); //True north
    d = dis/2; 
    lat1 = degreesToRadians(lat2); //Current lat point converted to radians
    lon1 = degreesToRadians(lon2); //Current long point converted to radians

    lat2 = Math.asin( Math.sin(lat1)*Math.cos(d/R) +
            Math.cos(lat1)*Math.sin(d/R)*Math.cos(brng));

    lon2 = lon1 + Math.atan2(Math.sin(brng)*Math.sin(d/R)*Math.cos(lat1),
            Math.cos(d/R)-Math.sin(lat1)*Math.sin(lat2));

    lat2 = radiansToDegrees(lat2);
    lon2 = radiansToDegrees(lon2);
    dots.push({x:lon2, y:lat2});

    //console.log("{\"x\":"+lat2+",\"y\":"+ lon2 + "}");
    //console.log("{\"x\":"+lon2+",\"y\":"+ lat2 + "}");


    var coords = [dis,lat2, lon2];
    return coords;
    
}
//console.log(createUpperRightCorner(0.1, 52.20472, 0.14056));

function createCorner(coords, brngdeg) {

    var R = 6378.1;  //Radius of the Earth	
        var d = coords[0];
        var brng = degreesToRadians(brngdeg); //Current bearing converted to radians.
        var lat1 = degreesToRadians(coords[1]); //Current lat point converted to radians
        var lon1 = degreesToRadians(coords[2]); //Current long point converted to radians

        var lat2 = Math.asin( Math.sin(lat1)*Math.cos(d/R) +
                Math.cos(lat1)*Math.sin(d/R)*Math.cos(brng));

        var lon2 = lon1 + Math.atan2(Math.sin(brng)*Math.sin(d/R)*Math.cos(lat1),
                Math.cos(d/R)-Math.sin(lat1)*Math.sin(lat2));

        lat2 = radiansToDegrees(lat2);
        lon2 = radiansToDegrees(lon2);

        ////console.log("{\"x\":"+lat2+",\"y\":"+ lon2 + "}");
        //console.log("{\"x\":"+lon2+",\"y\":"+ lat2 + "}");

        dots.push({x:lon2, y:lat2});
       
      var coords = [d,lat2, lon2];
      return coords;

}

function createWholeSquare(dis, lat, lon){
    //console.log(createSquareCorners(0.1,52.20472, 0.14056));
    var ur = createUpperRightCorner(dis,lat,lon);
    var ul = createCorner(ur, 270);
    var ll = createCorner(ul, 180);
    var lr = createCorner(ll, 90);
}	
createWholeSquare(0.1,44.492373,-87.929297);




run();