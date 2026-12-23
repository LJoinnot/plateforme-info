using UnityEngine;

// PISTES 2D et ISO : la caméra suit le joueur en douceur.
// À poser sur Main Camera, puis glisse le joueur dans la case Cible.
public class CameraSuivi2D : MonoBehaviour
{
    [SerializeField] private Transform cible;
    [SerializeField] private float douceur = 5f;

    void LateUpdate()
    {
        // On garde le z de la caméra (-10) : sinon elle entre dans le décor et ne voit plus rien.
        Vector3 but = new Vector3(cible.position.x, cible.position.y, transform.position.z);
        transform.position = Vector3.Lerp(transform.position, but, douceur * Time.deltaTime);
    }
}
