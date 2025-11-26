import axios from "axios";
import {expect,test,describe, vi, type Mocked} from "vitest";
vi.mock('axios');
const mockedAxios = axios as Mocked<typeof axios>;

test('test common matcher',()=>{
    expect(1).toBe(1);
});

test('test more matcher',()=>{
    const name = 'name'
    expect(name).toBe('name');
    expect(2+2).toBe(4);
    expect(2).not.toBe(3);
});


test('test boolean matcher',()=>{
    expect(1).toBeTruthy();
    expect(0).toBeFalsy();
});

test('test object matcher',()=>{
    const obj = {name:'name',age:18}
    expect(obj).toEqual({name:'name',age:18});
});

test('test array matcher',()=>{
    const arr = [1,2,3]
    expect(arr).toEqual([1,2,3]);
});


test('test string matcher',()=>{
    const str = 'hello world'
    expect(str).toBe('hello world');
    expect(str).toMatch(/hello/);
});


test('test number matcher',()=>{
    expect(1).toBe(1);
    expect(2+2).toBe(4);
    expect(2).not.toBe(3);
});

// test function
test('test function matcher',()=>{
    const fn = ()=>{
        return 1;
    }
    expect(fn()).toBe(1);
});


//
describe('function',()=>{
   const TestFn = (number:number,callback:(number:number)=>void)=>{
    if(number>10){
         callback(number);
    }   
    }

    const testAxios = async ()=> await axios.get('https://jsonplaceholder.typicode.com/todos/1');

    test('test function matcher',()=>{
        const fn = ()=>{
            return 1;
        }
        expect(fn()).toBe(1);
    });

    test('test TestFn',()=>{
        const cb = vi.fn();
        TestFn(11,cb);
        expect(cb).toHaveBeenCalled();
    });
    
    test('spy on method', ()=>{
        const obj = {
            name:'name',
            age:18,
            sayName(){
                return this.name;
            }
        }
        const spy = vi.spyOn(obj,'sayName');
        obj.sayName();
        expect(spy).toHaveBeenCalled();
        obj.sayName();
        expect(spy).toHaveBeenCalledTimes(2);
    })

    test('test mocked axios',async ()=>{
      mockedAxios.get.mockImplementation(()=>Promise.resolve({data:{}}));
      const res = await testAxios();
      expect(res).toEqual({data:{}});
    })
    
});
