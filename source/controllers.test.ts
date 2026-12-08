import test from "ava";
import { ContactsController } from "./controllers";
import * as contactsObject from "./contacts.json";

test("Testeo el constructor del controller", (t) => {
  const controller = new ContactsController();

  t.deepEqual(controller.contacts.getAll(), contactsObject);
});

test("processOptions devuelve todos los contactos si no se indica id", (t) => {
  const controller = new ContactsController();

  const result = controller.processOptions({
    action: "get",
    params: {},
  });

  t.deepEqual(result, controller.contacts.getAll());
});

// test("Testeo el método processOptions", (t) => {});

test("processOptions devuelve un contacto por id", (t) => {
  const controller = new ContactsController();

  const result = controller.processOptions({
    action: "get",
    params: { id: 2 },
  });

  t.deepEqual(result, { id: 2, name: "Paula" });
});

test("processOptions agrega y guarda un contacto", (t) => {
  const controller = new ContactsController();
  const contact = { id: 10, name: "Marce" };
  let saveCalled = false;

  controller.contacts.save = () => {
    saveCalled = true;
  };

  controller.processOptions({ action: "save", params: contact });

  t.deepEqual(controller.contacts.getOneById(contact.id), contact);
  t.true(saveCalled);
});