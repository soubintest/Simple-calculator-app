function save_history(x) {
    let h = document.getElementById("history");
    h.innerText += x;
    h.innerText += '\n';
}

function update(_v){
    document.querySelector('input').value=_v
 }

function append(_v){
    document.querySelector('input').value+=_v
}

function invert(){
    let v = document.querySelector('input').value;
    document.querySelector('input').value = `-(${v})`;
}

function calc(){
    const v=document.querySelector('input').value;
    try{
    const f=function (){
            console.log(v);
            const result = eval(v);
            console.log(result);
            return result;
        }
        update(v + " = " + f().toString())
    }catch(e){
        update(e)
    }    
}


