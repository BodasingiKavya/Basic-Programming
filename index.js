function newFunction(num){
    if(isprime(num)){
        return true;
    }
    return false;

}   
function isprime(n){
    for(let i=2;i<=n/2;i++){
        if(n%i==0){
            return false;
        }
    }
    return true;
}

console.log(newFunction(11));