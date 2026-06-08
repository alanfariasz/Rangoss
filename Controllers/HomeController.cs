using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace LoginRangossMVC.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }

        public ActionResult Delivery()
        {
            ViewBag.Message = "Your delivery page.";

            return View();
        }

        public ActionResult Formulario()
        {
            ViewBag.Message = "Your Formulario page.";

            return View();
        }

        public ActionResult Usuario()
        {
            ViewBag.Message = "Your Usuario page.";

            return View();
        }

        public ActionResult PedidoConfirmado()
        {
            ViewBag.Message = "Your Pedido page.";

            return View();
        }
    }
}