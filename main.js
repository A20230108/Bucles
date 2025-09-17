for(i=1; i<=5; i++){
    document.writeln("Este es el paso: "+i+"<br>");
}

num = prompt("ingresa el numero: ");
for(i=1; i<=12; i++){
    document.writeln(num + " x "+i+" = "+num*i+"<br>");
}

for(i=2; i<100; i=i+2){
    document.writeln(i," ");
}
document.writeln("<br>");
for(i=1; i<100; i=i+2){
    document.writeln(i," ");
}
    document.writeln("<br>");
for(i=10; i<100; i++){
    document.writeln(i," ");
}
document.writeln("<br>");
for(i=1; i<=50; i++){
    if (i % 2 == 0){
        document.writeln(i, "Par<br>");
    }else{
        document.writeln(i, "Impar<br>");
    }
}
multiplo = prompt("ingresa un multiplo: ");
for(i=1; i<=20; i++){
    document.writeln(i*multiplicacion,"<br>");
}
inferior = parseInt(prompt("ingrese el límite inferior: "))
superior = parseInt(prompt("ingrese el límite superior: "))
multipo = parseInt(promt("ingrese el múltiplo: "))
for(i=inferior; i<superior; i++){
    if(i % multiplo == 0){
        document.writeln(i," - ")
    }
}