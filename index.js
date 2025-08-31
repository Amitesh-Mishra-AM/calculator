const display=document.querySelector(".display");
const buttons= document.querySelectorAll("button");
let output='';

buttons.forEach(button => {
    button.addEventListener('click', ()=>{
        const value=button.dataset.value;
        console.log("clicked");
        if(value==='AC'){
            output='';
            display.value=output;
        }else if(value==='DEL'){
            output=output.slice(0,-1);
            display.value=output;
        }else if(value==='='){
            try{
                output= eval(output.replace('%', '/100'));
                if(output==='Infinity' || output==='-Infinity'){
                    output='Error';
                }
                display.value=output;
            }catch{
                output='Error';
                display.value=output;
            }
        }else{
            output+=value;
            display.value=output;
        }
    } );
} );

document.addEventListener('keydown',(event)=>{
    const key= event.key;
    if(/[0-9+\-*.%]/.test(key)){
        output+=key;
        display.value=output;
    }else if(key==='Enter'){
        try{
            output=eval(output.replace('%', '/100'));
            if(output==='Infinity' || output==='-Infinity'){
                output='Error';
            }
            display.value=output;
        }catch{
            output='Error';
            display.value=output;
        }
    }else if(key==='Backspace'){
        output= output.slice(0,-1);
        display.value=output;
    }else if(key === 'Escape'){
        output='';
        display.value=output;
    }
});