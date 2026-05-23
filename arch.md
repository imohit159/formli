Signup → save user → send verification email → redirect to "check your email" page
                                                        ↓
                                              User clicks link in email
                                                        ↓
                                              emailVerifiedAt = new Date()
                                                        ↓
                                                  redirect to login
                                                        ↓
                                              Login → check emailVerifiedAt
                                              if null → throw "Please verify your email first"
                                              if set → createSession → set cookies → dashboard