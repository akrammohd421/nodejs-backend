//env variables
//command line aqrguments
//exit code
//process lifecycle events

//read back end port from env file
//ead secrets - db urls, api keys, password, google auth secret 
//read cli arguments in secrets

// process.env

import process from 'node:process'

const nodeEnv = process.env.NODE_ENV ?? "development"

//process.env values are always string or ubndefined