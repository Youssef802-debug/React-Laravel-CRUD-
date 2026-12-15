<?php

namespace App\Http\Controllers;

use App\Models\CRUD;
use Illuminate\Http\Request;

class CRUDController extends Controller
{
    public function read(){

$data=CRUD::all();

return inertia('CRUD/READ', compact('data'));

    }

    public function create(){

        return inertia('CRUD/CREATE');

    }       
    
    
    public function add(Request $request){

$data= new CRUD();
$data->name=$request->name;
$data->age=$request->age;
$data->email=$request->email;
$data->adress=$request->adress;
$data->save();


return redirect()->route('read');


    }

public function delete($id){

CRUD::destroy($id);
return redirect()->route('read');

}
public function edit(CRUD $person){
    return inertia('CRUD/UPDATE', ['data' => $person]);
}

public function update(Request $request, CRUD $person){
    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'age' => ['required', 'integer', 'min:0'],
        'email' => ['required', 'email', 'max:255'],
        'adress' => ['required', 'string', 'max:255'],
    ]);

    $person->update($validated);

    return redirect()->route('read');
}
}
