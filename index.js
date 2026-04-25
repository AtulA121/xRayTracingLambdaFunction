const AWSXRay = require('aws-xray-sdk');

exports.handler = async (event) => {

    const segment = AWSXRay.getSegment();

    // Step 1: DB operation
    const dbSub = segment.addNewSubsegment("DB_CALL");

    await fakeDbCall(); // simulate DB
    dbSub.close();

    // Step 2: API call
    const apiSub = segment.addNewSubsegment("API_CALL");
    await fakeApiCall();

    // Step 2: API call
    const apiSub = segment.addNewSubsegment("API_CALL");
    await fakeApiCall2();

    apiSub.close();

    return "done";
};

async function fakeDbCall() {
    return new Promise(res => setTimeout(res, 200));
}

async function fakeApiCall() {
    return new Promise(res => setTimeout(res, 500));
}

async function fakeApiCall2() {
    return new Promise(res => setTimeout(res, 1000));
}