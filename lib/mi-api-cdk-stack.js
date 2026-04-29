const { Stack } = require('aws-cdk-lib')
const lambda = require('aws-cdk-lib/aws-lambda')
const apigateway = require('aws-cdk-lib/aws-apigateway')

class MiApiCdkStack extends Stack {
    constructor(scope, id, props) {
        super(scope, id, props)

        const miFuncion = new lambda.Function(this, 'MiFuncion', {
            runtime: lambda.Runtime.NODEJS_20_X,
            code: lambda.Code.fromAsset('lambda'),
            handler: 'index.handler'
        })

        const api = new apigateway.LambdaRestApi(this, 'MiApi', {
            handler: miFuncion
        })
    }
}

module.exports = { MiApiCdkStack }
