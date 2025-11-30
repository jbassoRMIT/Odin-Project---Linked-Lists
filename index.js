class linkedList{
    constructor(list=[]){
        this.list=list
    }
    append(value){
        const node=new Node(value);
        this.list.push(node);
    }
    prepend(value){
        const node=new Node(value);
        this.list.unshift(node);
    }
    size(){
        return this.list.length;
    }
    head(){
        return this.list[0];
    }
    tail(){
        const arrayLength=this.list.length;
        return this.list[arrayLength-1];
    }
    at(index){
        return this.list[index];
    }
    pop(){
        this.list.pop();
    }
    contains(value){
        //iterate over the list contents, return true if found
        for(let node of this.list){
            if(node.value==value){
                return true;
            }
        }
        //If we got to this stage, value was not found, so return false
        return false;
    }
    find(value){
        const listLength=this.list.length;
        for (let i=0;i<listLength;i++){
            if(this.list[i].value==value){
                return i;
            }
        }
        //if we got to this stage, value was not found so return null
        return  null;
    }
    toString(){
        let result="";
        for(let node of this.list){
            result+=`( ${node.value} ) -> `;
        }
        result+=`( null )`;
        return result;
    }
}

class Node{
    constructor(value=null,nextNode=null){
        this.value=value;
        this.nextNode=nextNode;
    }
}

const list=new linkedList();
// list.append(5);
// list.append(10);
// list.append(12);
// list.append(90);
// list.prepend(3);
// list.size();
// list.head();
// console.log(list.list);
// console.log(list.size());
// console.log(list.head());
// console.log(list.tail());
// console.log(list.at(2));
// list.pop();
// console.log(list.list);
// console.log(list.contains(10));
// console.log(list.contains(42));
// console.log(list.find(10));
// console.log(list.find(42));
// console.log(list.toString());

//Test code
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");