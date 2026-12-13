


const navigate=useNavigate();
    const [error,setError]= useState('');
    const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm();
    const onSubmit=async (values)=>{
       try{
        localStorage.setItem('token')
        localStorage.setItem('user',JSON.stringify(Response.user))
       }
       catch (err){
        setError(err.message || 'unable to create account')
       }
    }
    return <div className='mx-auto max-w-md py-8'>
        <Card className="p-6 sm:p-9">
          <div className='mb-7'>
            <p className='mb-2 text-xs font-bold uppercase tracking-[.2em] text-green-900'>Join the community</p>
            <h1 className='text-3xl font-black tracking-tight'>
                Create an account
            </h1>
            <p className='mt-2 text-slate-600 dark:text-slate-400 '>
                Join GG-recipe to make your stomach delicious.
            </p>
          </div>
          {error ?<Alert severity="error" className="mt-4">{error}</Alert>:null}
          <form className='mt-6 space-y-4' onSubmit={handleSubmit(onSubmit)}>
            <Field label="Name" autoComplete="name" {...register('name',{required:'Name is required'})} error={error.name?.message}/>
            <Field label="Email" type="email" autoComplete="email" {...register('email',{required:"Email is required"})} error={errors.email?.message}/>
            <Field label="Password" type="password" autoComplete="new-password" 
            {...register('password',{required:"password is required", 
              minLength:{value:6,message:"Minmum 6 characters"},
              maxLength:{value:8,message:"Maximum 8 characters"},
             pattern:
             {value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*[*\d])(?=.*[^A-Za-z0-9\s])\S+$/,message:"Include upperCase, lowerCase , number and special character"}})}/>
            <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting? 'Creating...':'created account'}</Button>
          </form>
        </Card>
    </div>