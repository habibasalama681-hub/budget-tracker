const form=document.getElementById('itemForm');
const taskInput=document.getElementById('task');
const amountInput=document.getElementById('amount');
const categoryInput=document.getElementById('category');
const itemList=document.getElementById('itemList');
const searchInput=document.getElementById('search');
const totalExpenseDisplay=document.getElementById('totalExpense');
const totalTaskDisplay=document.getElementById('totalTask');
let totalExpense=0;
let totalTask=0;
if (localStorage.getItem('savedList')) {
  itemList.innerHTML = localStorage.getItem('savedList');
  totalExpense = parseFloat(localStorage.getItem('savedExpense')) || 0;
  totalTask = parseInt(localStorage.getItem('savedTasks')) || 0;
  totalExpenseDisplay.textContent = `Total Expense: ${totalExpense.toFixed(2)} EGP`;
  totalTaskDisplay.textContent = `Total Task: ${totalTask}`;
  const oldButtons = itemList.querySelectorAll('button');
  oldButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const p = btn.parentElement;
      const text = p.textContent;
      const amountMatch = text.match(/Amount:\s*([\d.]+)/);
      const itemAmount = amountMatch ? parseFloat(amountMatch[1]) : 0;

      p.remove();
      totalExpense -= itemAmount;
      totalTask--;
      totalExpenseDisplay.textContent = `Total Expense: ${totalExpense.toFixed(2)} EGP`;
      totalTaskDisplay.textContent = `Total Task: ${totalTask}`;
      saveData();
    });
  });
}
form.addEventListener('submit',function(event){
    event.preventDefault();
    const task=taskInput.value.trim();
    const amount=parseFloat(amountInput.value);
    const category=categoryInput.value.trim();
    const p =document.createElement('p');
    p.textContent=`Task: ${task}, Amount: ${amount.toFixed(2)} EGP, Category: ${category}`;
    itemList.appendChild(p);
    totalExpense+=amount;
    totalExpenseDisplay.textContent=`Total Expense: ${totalExpense.toFixed(2)} EGP`;
    totalTask++;
    totalTaskDisplay.textContent=`Total Task: ${totalTask}`;   
const deleteButton=document.createElement('button');
deleteButton.textContent='Delete All';
deleteButton.style.marginLeft="10px";
p.appendChild(deleteButton)
deleteButton.addEventListener('click',function(){
    p.remove();
    totalExpense-=amount;
    totalTask--;
    totalExpenseDisplay.textContent=`Total Expense:${totalExpense.toFixed(2)}EGP`;
    totalTaskDisplay.textContent=`Total Task;${totalTask}`
    saveData();
});
form.reset()
saveData();
});
searchInput.addEventListener('input',function(){
  const searchText = searchInput.value.tolowerCase();
  const allTasks = itemList.querySelectorAll('p');
  allTasks.forEach(function(taskItem){
    const text= taskItem.textContent.toLowerCase();
    if(text.includes(searchText)){
        taskItem.style.display='block';
    }else{
        taskItem.style.display='none';
    }
  })

})
function saveData() {
  localStorage.setItem('savedList', itemList.innerHTML);
  localStorage.setItem('savedExpense', totalExpense);
  localStorage.setItem('savedTasks', totalTask);
}

