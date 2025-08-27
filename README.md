# generate jwt 

node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
# generte x api key 
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

PORT=5000

# create table
node scripts/createTables.js

