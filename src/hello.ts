
function hellotimes(n:number,s:string){
  for(let i:number=0; i<n; i++) {
    //console.log('H'+'i'.repeat(i));
    console.log(`Hello ${s}, for the ${i}th time`);
  }
}

hellotimes(10, "bob");


