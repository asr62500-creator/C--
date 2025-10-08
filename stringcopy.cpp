#include<iostream>
using namespace std;
char* Xstrcopy(char source[]){
    static char destination[200];int i =0;
    while (source[i]!='\0'){
        destination[i]=source[i];
        i++;
    }destination[i]='\0';
    return destination;
}
int main ( ) {
char str[200];
cout<<"Enter the string : ";
cin.getline(str,200);

cout<<"CopiedString is : "<<Xstrcopy(str);

return 0;
}