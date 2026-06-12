function maskEmail(email) {
  let i = email.indexOf("@");
  let chars = email.slice();
  let masked = '';
  let j;
  masked += chars[0]
  for(j=2;j<i;j++){
    masked += '*';
  }
  masked += chars[j-1];
  masked += chars[j];
  console.log(masked.toString() + email.substring(i+1));
}

maskEmail('myEmail@email.com')