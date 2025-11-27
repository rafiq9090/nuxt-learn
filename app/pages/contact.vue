<template>
  <div>
    <h1 class="text-slate-800 bg-slate-400 p-4 text-center font-bold">Contact Us</h1>
    <p>Get in touch with us for more information.</p>
    <form style="margin-top: 20px;">
      <div style="margin-bottom: 15px;">
        <label for="name">Name:</label>
        <input id="name" type="text" placeholder="Your name" style="width: 100%; padding: 8px; margin-top: 5px;">
      </div>
      <div style="margin-bottom: 15px;">
        <label for="email">Email:</label>
        <input id="email" type="email" placeholder="Your email" style="width: 100%; padding: 8px; margin-top: 5px;">
      </div>
      <div style="margin-bottom: 15px;">
        <label for="message">Message:</label>
        <textarea id="message" placeholder="Your message" style="width: 100%; padding: 8px; margin-top: 5px; height: 120px;"></textarea>
      </div>
      <button type="submit" class=" w-20 bg-black text-slate-500 ">Send</button>
    </form>
  </div>
</template>