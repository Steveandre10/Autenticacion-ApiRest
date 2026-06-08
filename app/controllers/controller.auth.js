import jwt from 'jsonwebtoken';

const SECRET = 'mi_clave_10102007';

export const login = async (req, res) => {
    try{
        const { usuario, contraseña } = req.body;

        //validacion de credenciales
        if (usuario !== 'admin' || contraseña !== 'admin123') {
            return res.status (401).json ({ error: 'Credenciales incorrectas'});
    
        }

        //Generar token JWT

        const token = jwt.sign(
            { usuario},
            SECRET,
            { expriesIn: '2h'}
        );

        res.json({token});
    } catch (error) {
        res.status(500).json({error: error.message})
    };
}