
class User {
    public id: number;
    public name: string;
    public email: string;
    private password: string;
    protected phone: string;
    private age: number;
  public notebooks: NoteBook[] = [];
    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;

        if (age >= 18 && age <= 60) {
            this.age = age;
        } else {
            throw new Error("Age must be between 18 and 60");
        }
    }

    public displayInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.phone}`);
        console.log(`Age: ${this.age}`);
    }

     public addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }
}


class Admin extends User {

    manageNotes(): void {
        console.log("Admin is managing notes");

    }
}



class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User;

    constructor(id: number, title: string, content: string, userId: User) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;     //Association
    }
    preview(): string {
        return this.content.substring(0,20)
    }
}



class NoteBook {
    private notes: Note[] = [];

    addNote(note: Note): void {
        this.notes.push(note);
    }

    removeNote(id: number): void {
        this.notes = this.notes.filter(note => note.id !== id);
    }
}


class DataStorage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    getAllItems(): T[] {
        return this.items;
    }
}

