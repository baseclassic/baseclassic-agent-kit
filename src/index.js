import {createHash} from 'node:crypto'
export const BASE_CHAIN_ID=8453
export const BASE_RPC='https://mainnet.base.org'
export function capsuleHash({recipient,amount,maxFee,chainId=BASE_CHAIN_ID}){
  if(!/^0x[0-9a-fA-F]{40}$/.test(recipient||'')) throw new Error('Valid recipient required')
  if(!(Number(amount)>0)||!(Number(maxFee)>=0)) throw new Error('Valid amount and maxFee required')
  return '0x'+createHash('sha256').update(JSON.stringify({recipient:recipient.toLowerCase(),amount:Number(amount),maxFee:Number(maxFee),chainId})).digest('hex')
}
export function reviewPayment(input){return {status:'reviewed',chainId:BASE_CHAIN_ID,...input,capsuleHash:capsuleHash(input),note:'Review hash binds recipient, amount and fee. Wallet signs the payment.'}}
export async function verifyReceipt(txHash,rpcUrl=BASE_RPC){
  if(!/^0x[0-9a-fA-F]{64}$/.test(txHash||'')) throw new Error('Valid transaction hash required')
  const r=await fetch(rpcUrl,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_getTransactionReceipt',params:[txHash]})})
  const tx=(await r.json()).result
  if(!tx) return {found:false,txHash}
  return {found:true,txHash,status:tx.status==='0x1'?'success':'reverted',block:parseInt(tx.blockNumber,16),from:tx.from,to:tx.to,gasUsed:parseInt(tx.gasUsed,16)}
}
export async function networkStatus(rpcUrl=BASE_RPC){
  const call=async m=>{const r=await fetch(rpcUrl,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:m,params:[]})});return (await r.json()).result}
  const [b,g]=await Promise.all([call('eth_blockNumber'),call('eth_gasPrice')])
  return {network:'Base mainnet',chainId:BASE_CHAIN_ID,block:parseInt(b,16),gasGwei:+(parseInt(g,16)/1e9).toFixed(4)}
}
