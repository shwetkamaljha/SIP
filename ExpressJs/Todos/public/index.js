      const inp = document.querySelector(".inp");
      const btn = document.querySelector("button");
      const taskList = document.querySelector(".taskList");

      function updateTodo(data) {
        taskList.innerHTML="";
        data.forEach((e) => {
          let li = document.createElement("li"); // creating a new tag
          li.classList.add("taskName"); // adding class name into the list
          li.innerHTML = `<span class="pan">${e}</span> 
                           <div class="btnGroup">
                            <button class="upBtn"> up </button>
                            <button class="downBtn"> down </button>
                            <button class="delBtn"> del </button>
                            </div>`;
          taskList.appendChild(li);
        });
        inp.value = "";
      }

      
          async function loadTodos() {
            try{
                let {data} = await axios.get('/api/todos');
                console.log(data);
                updateTodo(data);
            }
            catch({error}) {
                console.log(error)
            }
        }
        loadTodos();

      taskList.addEventListener('click', async(e) => {
            // console.log(e.target);
            let btns = e.target;
            if (btns.classList.contains('upBtn')){
                console.log(btns.parentElement.previousElementSibling.innerText);
                let task = btns.parentElement.previousElementSibling.innerText;

                // let {data} = await axios.get(`/increase?work=${task}`)
                let {data} = await axios.put('/api/increase', {work: task})
                updateTodo(data);
            }
            else if (btns.classList.contains('downBtn')){
                console.log(btns.parentElement.previousElementSibling.innerText);
                let task = btns.parentElement.previousElementSibling.innerText;

                // let {data} = await axios.get(`/decrease?work=${task}`)
                let {data} = await axios.patch('/api/decrease', {work: task})
                updateTodo(data);
            }
       else if (btns.classList.contains('delBtn')){
                console.log(btns.parentElement.previousElementSibling.innerText);
                let task = btns.parentElement.previousElementSibling.innerText

                // let {data} = await axios.get(`/delete?work=${task}`)
                let {data} = await axios.delete('/api/delete', {data: {work: task}});
                updateTodo(data);
            }
          })
          
      // btn.addEventListener("click", async () => {
      //   let task = inp.value;
      //   let { data } = await axios.get(`/addtask?work=${task}`); // axios is the method of sending data to the backend on addtask path through work variable
      //   console.log(data);

         btn.addEventListener("click", async () => {
        let task = inp.value;
        let { data } = await axios.post('/api/addtask',{work:task}); // axios is the method of sending data to the backend on addtask path through work key
        console.log(data);

        updateTodo(data)
      });
