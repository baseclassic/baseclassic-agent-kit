#!/usr/bin/env node
import {networkStatus,reviewPayment,verifyReceipt} from '../src/index.js'
const [cmd,...a]=process.argv.slice(2)
try{
 if(cmd==='verify'&&a[0]&&a[0].startsWith('0x')) console.log(JSON.stringify(await verifyReceipt(a[0]),null,2))
 else if(cmd==='verify') console.log(JSON.stringify(await networkStatus(),null,2))
 else if(cmd==='review') console.log(JSON.stringify(reviewPayment({recipient:a[0],amount:a[1],maxFee:a[2]??'0'}),null,2))
 else console.log('Usage: baseclassic verify [txHash] | baseclassic review <recipient> <amountEth> <maxFeeEth>')
}catch(e){console.error(e.message);process.exit(1)}
